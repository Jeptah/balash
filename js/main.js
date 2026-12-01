import { generate, DIFFICULTIES } from './generator.js';
import { Game } from './game.js';
import { THEMES, DEFAULT_THEME, POOL_SIZE, resolveView } from './themes.js';
import { randomCaseNumber } from './rng.js';
import { installSprite } from './icons.js';
import { renderBoard, renderClues, legendHtml, formatTime, itemName } from './ui.js';

const $ = (id) => document.getElementById(id);
const els = {
  header: $('header'), toolbar: $('toolbar'), layout: $('layout'),
  board: $('board'), vclues: $('vclues'), hclues: $('hclues'), status: $('status'),
  cluesPanel: $('cluesPanel'), cluesBody: $('cluesBody'),
  caseLabel: $('caseLabel'), diffLabel: $('diffLabel'), timer: $('timer'), progress: $('progressBar'),
  undo: $('undoBtn'), redo: $('redoBtn'), check: $('checkBtn'), restart: $('restartBtn'), tidy: $('tidyBtn'),
  modeElim: $('modeElim'), modePlace: $('modePlace'),
  newBtn: $('newBtn'), helpBtn: $('helpBtn'), shareBtn: $('shareBtn'),
  newDlg: $('newDlg'), helpDlg: $('helpDlg'), winDlg: $('winDlg'),
  sizeSel: $('sizeSel'), diffSel: $('diffSel'), startBtn: $('startBtn'),
  legend: $('legend'), winText: $('winText'), winNew: $('winNew'), clueCount: $('clueCount'),
};

// ---------- storage (best effort) ----------
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
};
const settings = { mode: 'eliminate', autoTidy: true, size: 6, difficulty: 'normal', theme: DEFAULT_THEME, ...store.get('balash:settings') };
const saveSettings = () => store.set('balash:settings', settings);

const theme = THEMES[settings.theme] || THEMES[DEFAULT_THEME];
let game, view;
const saveGame = () => store.set('balash:game', game.serialize());

installSprite();

// ---------- game lifecycle ----------
function startGame(seed, size, difficulty) {
  game = new Game(generate({ seed, size, difficulty, pool: POOL_SIZE }));
  afterLoad();
}

function afterLoad() {
  view = resolveView(theme, game.p);
  const url = new URL(location.href);
  url.search = `?case=${game.p.seed}&size=${game.p.size}&level=${game.p.difficulty}`;
  history.replaceState(null, '', url);
  els.caseLabel.textContent = `Case #${game.p.seed}`;
  els.diffLabel.textContent = `${game.p.size}×${game.p.size} · ${cap(game.p.difficulty)}`;
  document.title = `Balash · Case #${game.p.seed}`;
  renderAll();
  saveGame();
}

function boot() {
  const q = new URLSearchParams(location.search);
  const saved = store.get('balash:game');
  const usable = (p) => p && Array.isArray(p.picks);
  if (q.has('case')) {
    const seed = parseInt(q.get('case'), 10) || randomCaseNumber();
    const size = clamp(parseInt(q.get('size'), 10) || 6, 4, 8);
    const diff = DIFFICULTIES.includes(q.get('level')) ? q.get('level') : 'normal';
    const p = saved?.puzzle;
    if (usable(p) && p.seed === seed && p.size === size && p.difficulty === diff) {
      game = new Game(p, saved);
      afterLoad();
    } else {
      startGame(seed, size, diff);
    }
  } else if (usable(saved?.puzzle)) {
    game = new Game(saved.puzzle, saved);
    afterLoad();
  } else {
    startGame(randomCaseNumber(), settings.size, settings.difficulty);
  }
}

// ---------- rendering ----------
function renderAll() {
  renderBoard(els.board, game, view);
  lastCand = game.cand;
  renderClues(els.vclues, els.hclues, game, view);
  updateClueCount();
  updateChrome();
  fit();
}

let lastCand = null;
function renderBoardOnly() {
  renderBoard(els.board, game, view, lastCand);
  lastCand = game.cand;
  updateChrome();
}

function updateClueCount() {
  els.clueCount.textContent = `${game.done.size}/${game.p.clues.length} crossed off`;
}

function updateChrome() {
  els.undo.disabled = !game.history.length;
  els.redo.disabled = !game.future.length;
  els.timer.textContent = formatTime(game.elapsed);
  els.progress.style.width = `${Math.round(game.progress() * 100)}%`;
  els.modeElim.setAttribute('aria-pressed', settings.mode === 'eliminate');
  els.modePlace.setAttribute('aria-pressed', settings.mode === 'place');
  els.tidy.setAttribute('aria-pressed', settings.autoTidy);
  document.body.classList.toggle('mode-place', settings.mode === 'place');
}

// ---------- fit the whole game into the window ----------
// Chooses the layout (board beside clues, or clues below) and the shape of the
// small-icon grid inside each cell (e.g. 3x2 or 2x3 for six items) that gives the
// largest icons, then shrinks clue tiles until they fit the space that is left.
function fit() {
  if (!game) return;
  // When clues sit below the board, try a few ways of splitting the height and
  // keep the one where board icons and clue icons are both as large as possible.
  let best = null;
  for (let frac = 0.22; frac <= 0.52; frac += 0.04) {
    const s = settle(frac);
    const tok = fitClueTokens();
    const score = Math.min(s, tok);
    if (!best || score > best.score) best = { frac, score };
    if (document.body.dataset.layout === 'side') return;
  }
  settle(best.frac);
  fitClueTokens();
}

// The header and toolbar can re-wrap once the board size changes, so repeat
// until the measured heights stop changing. Returns the icon size.
function settle(clueFrac) {
  let last = '';
  for (let pass = 0; pass < 4; pass++) {
    const used = fitOnce(clueFrac);
    if (used === last) break;
    last = used;
  }
  return parseFloat(document.documentElement.style.getPropertyValue('--icon'));
}

function fitOnce(clueFrac) {
  const W = document.documentElement.clientWidth;
  const H = window.innerHeight;
  const N = game.N, R = game.R;
  const phone = W < 600;
  const pad = phone ? 10 : 14;
  const gap = phone ? 3 : 4;
  const label = phone ? 14 : 18;
  const colnum = 16;
  const cellPad = phone ? 4 : 6; // padding inside a cell, both sides together
  const statusH = 30;
  const root = document.documentElement.style;
  root.setProperty('--pad', `${pad}px`);
  root.setProperty('--gap', `${gap}px`);
  root.setProperty('--label', `${label}px`);

  const headerH = els.header.getBoundingClientRect().height + 3;
  const toolbarH = els.toolbar.getBoundingClientRect().height + 8;
  const availH = H - headerH - 2 * pad;
  const boardChromeH = toolbarH + statusH;

  const iconSize = (bw, bh, mc, mr) => Math.min(
    (bw - label - gap * N - cellPad * N) / (N * mc),
    (bh - colnum - gap * R - cellPad * R) / (R * mr),
  );

  const shapes = [];
  for (let mc = 1; mc <= N; mc++) {
    const mr = Math.ceil(N / mc);
    if (mc * mr - N >= mc) continue; // no fully empty row of slots
    if (mc / mr < 0.5 || mc / mr > 3) continue;
    shapes.push([mc, mr]);
  }

  let best = null;
  const consider = (o) => { if (!best || o.s > best.s + 0.01) best = o; };
  for (const [mc, mr] of shapes) {
    if (!phone) {
      // Side by side: toolbar and status live in the clue panel, the board gets the full height.
      const minPanel = W > 1300 ? 400 : 320;
      consider({ layout: 'side', mc, mr, s: iconSize(W - 3 * pad - minPanel, availH, mc, mr) });
    }
    const minClue = Math.max(120, availH * clueFrac);
    consider({ layout: 'stack', mc, mr, s: iconSize(W - 2 * pad, availH - boardChromeH - minClue - pad, mc, mr) });
  }

  const s = Math.max(9, Math.min(96, Math.floor(best.s)));
  const cw = best.mc * s + cellPad, ch = best.mr * s + cellPad;
  root.setProperty('--icon', `${s}px`);
  root.setProperty('--cw', `${cw}px`);
  root.setProperty('--ch', `${ch}px`);
  root.setProperty('--cellpad', `${cellPad / 2}px`);
  els.board.style.setProperty('--n', N);
  els.board.style.setProperty('--mc', best.mc);
  els.board.style.setProperty('--mr', best.mr);
  document.body.dataset.layout = best.layout;
  placeChrome(best.layout);

  const boardBlockH = boardChromeH + colnum + R * ch + gap * R;
  const panelH = best.layout === 'side' ? availH : Math.max(120, availH - boardBlockH - pad);
  els.cluesPanel.style.height = `${Math.floor(panelH)}px`;
  return `${best.layout}|${s}|${best.mc}|${Math.round(els.header.getBoundingClientRect().height)}|${Math.round(els.toolbar.getBoundingClientRect().height)}`;
}

// Toolbar + status sit above/below the board on narrow screens, and at the top
// of the clue panel when the board is beside the clues (so the board gets all the height).
function placeChrome(layout) {
  const boardWrap = els.board.parentElement;
  if (layout === 'side') {
    if (els.toolbar.parentElement !== els.cluesPanel) {
      els.cluesPanel.prepend(els.toolbar, els.status);
    }
  } else if (els.toolbar.parentElement !== boardWrap) {
    boardWrap.prepend(els.toolbar);
    boardWrap.append(els.status);
  }
}

function fitClueTokens() {
  const body = els.cluesBody;
  for (let t = 76; t >= 16; t -= 2) {
    els.cluesPanel.style.setProperty('--tok', `${t}px`);
    if (body.scrollHeight <= body.clientHeight + 1) return t;
  }
  return 16;
}

let fitQueued = false;
const queueFit = () => {
  if (fitQueued) return;
  fitQueued = true;
  requestAnimationFrame(() => { fitQueued = false; fit(); });
};
window.addEventListener('resize', queueFit);
document.fonts?.ready.then(queueFit);

// ---------- status line ----------
let statusTimer;
function say(text, tone = '') {
  els.status.textContent = text;
  els.status.dataset.tone = tone;
  clearTimeout(statusTimer);
  if (tone) statusTimer = setTimeout(() => { els.status.dataset.tone = ''; }, 2500);
}

function changed() {
  renderBoardOnly();
  saveGame();
  if (!game.won && game.isComplete()) {
    if (game.isCorrect()) {
      game.won = true;
      saveGame();
      els.winText.textContent = `Case #${game.p.seed} solved in ${formatTime(game.elapsed)}.`;
      setTimeout(() => els.winDlg.showModal(), 250);
    } else {
      say('Every cell is filled, but something doesn’t add up. Try Check.', 'bad');
    }
  }
}

// ---------- board input ----------
function act(target, alt) {
  const r = +target.dataset.r, c = +target.dataset.c, i = +target.dataset.i;
  if (game.won) return;
  if (target.dataset.placed) {
    if (alt && game.unplace(r, c)) { say('Cell cleared.'); changed(); }
    else if (game.locked.has(r * game.N + c)) say('That one was given at the start.');
    return;
  }
  const mode = alt ? (settings.mode === 'eliminate' ? 'place' : 'eliminate') : settings.mode;
  if (mode === 'eliminate') {
    if (game.toggle(r, c, i, settings.autoTidy)) changed();
    else say('A cell needs at least one possibility left.', 'bad');
  } else {
    const res = game.place(r, c, i, settings.autoTidy);
    if (res.ok) changed();
    else if (res.reason === 'placed-elsewhere') say(`${itemName(view, { r, i })} is already placed in column ${res.col + 1}.`, 'bad');
    else if (res.reason === 'empties-cell') say(`That would leave column ${res.col + 1} with nothing possible.`, 'bad');
  }
}

let pressTimer = null, pressStart = null, lastLongPress = 0, suppressClick = false;
const cellTarget = (e) => e.target.closest('[data-r]');

els.board.addEventListener('click', (e) => {
  if (suppressClick) { suppressClick = false; return; }
  const t = cellTarget(e);
  if (t) act(t, e.shiftKey);
});
els.board.addEventListener('contextmenu', (e) => {
  const t = cellTarget(e);
  if (!t) return;
  e.preventDefault();
  if (Date.now() - lastLongPress < 800) return;
  act(t, true);
});
els.board.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse') return;
  const t = cellTarget(e);
  if (!t) return;
  pressStart = { x: e.clientX, y: e.clientY };
  pressTimer = setTimeout(() => {
    lastLongPress = Date.now();
    suppressClick = true;
    navigator.vibrate?.(15);
    act(t, true);
  }, 450);
});
const cancelPress = () => { clearTimeout(pressTimer); pressTimer = null; };
els.board.addEventListener('pointerup', cancelPress);
els.board.addEventListener('pointercancel', cancelPress);
els.board.addEventListener('pointermove', (e) => {
  if (pressStart && Math.hypot(e.clientX - pressStart.x, e.clientY - pressStart.y) > 10) cancelPress();
});

// hover a candidate -> show its name and light up clues that mention it
els.board.addEventListener('mouseover', (e) => {
  const t = cellTarget(e);
  clearClueHighlight();
  if (!t) return;
  const key = `${t.dataset.r}.${t.dataset.i}`;
  document.querySelectorAll('.clue').forEach((el) => {
    if (el.dataset.items.split(' ').includes(key)) el.classList.add('hl');
  });
  const r = +t.dataset.r, c = +t.dataset.c;
  const name = itemName(view, { r, i: +t.dataset.i });
  if (t.dataset.placed) say(`${name} · column ${c + 1}${game.locked.has(r * game.N + c) ? ' (given)' : ' · right-click to clear'}`);
  else say(t.classList.contains('off')
    ? `${name} · ruled out · click to bring back`
    : settings.mode === 'eliminate' ? `${name} · click to rule out · right-click to place here` : `${name} · click to place here · right-click to rule out`);
});
els.board.addEventListener('mouseleave', () => { clearClueHighlight(); say(''); });

function clearClueHighlight() {
  document.querySelectorAll('.clue.hl').forEach((el) => el.classList.remove('hl'));
}

// ---------- clue input ----------
function highlightItems(items) {
  els.board.querySelectorAll('.hl').forEach((el) => el.classList.remove('hl'));
  if (!items) return;
  for (const key of items.split(' ')) {
    const [r, i] = key.split('.');
    els.board.querySelectorAll(`[data-r="${r}"][data-i="${i}"]`).forEach((el) => el.classList.add('hl'));
  }
}

for (const list of [els.vclues, els.hclues]) {
  list.addEventListener('mouseover', (e) => {
    const t = e.target.closest('.clue');
    if (!t) return;
    highlightItems(t.dataset.items);
    say(t.dataset.tip);
  });
  list.addEventListener('mouseleave', () => { highlightItems(null); say(''); });
  list.addEventListener('focusin', (e) => {
    const t = e.target.closest('.clue');
    if (t) { highlightItems(t.dataset.items); say(t.dataset.tip); }
  });
  list.addEventListener('click', (e) => {
    const t = e.target.closest('.clue');
    if (!t || t.dataset.k === '') return;
    const k = +t.dataset.k;
    if (game.done.has(k)) game.done.delete(k); else game.done.add(k);
    t.classList.toggle('done', game.done.has(k));
    t.setAttribute('aria-pressed', game.done.has(k));
    updateClueCount();
    highlightItems(t.dataset.items);
    say(t.dataset.tip);
    saveGame();
  });
}

// ---------- toolbar ----------
els.modeElim.addEventListener('click', () => { settings.mode = 'eliminate'; saveSettings(); updateChrome(); });
els.modePlace.addEventListener('click', () => { settings.mode = 'place'; saveSettings(); updateChrome(); });
els.tidy.addEventListener('click', () => {
  settings.autoTidy = !settings.autoTidy;
  saveSettings();
  updateChrome();
  say(settings.autoTidy ? 'Auto-tidy on: rows clean themselves up as you place items.' : 'Auto-tidy off: you do all the eliminating.');
});
els.undo.addEventListener('click', () => { if (game.undo()) changed(); });
els.redo.addEventListener('click', () => { if (game.redo()) changed(); });
els.restart.addEventListener('click', () => {
  if (game.restart()) { game.won = false; changed(); say('Back to the start. Undo brings your work back.'); }
});
els.check.addEventListener('click', () => {
  const bad = game.mistakes();
  if (!bad.length) { say('No mistakes so far.', 'good'); return; }
  say(`${bad.length} cell${bad.length > 1 ? 's have' : ' has'} the right answer ruled out.`, 'bad');
  const cells = els.board.querySelectorAll('.cell');
  bad.forEach((k) => cells[k]?.classList.add('wrong'));
  setTimeout(() => cells.forEach((c) => c.classList.remove('wrong')), 2500);
});

document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return;
  const mod = e.ctrlKey || e.metaKey;
  const key = e.key.toLowerCase();
  if (mod && key === 'z' && !e.shiftKey) { e.preventDefault(); if (game.undo()) changed(); }
  else if (mod && (key === 'y' || (key === 'z' && e.shiftKey))) { e.preventDefault(); if (game.redo()) changed(); }
  else if (!mod && key === 'e') { settings.mode = 'eliminate'; saveSettings(); updateChrome(); }
  else if (!mod && key === 'p') { settings.mode = 'place'; saveSettings(); updateChrome(); }
});

// ---------- dialogs ----------
els.newBtn.addEventListener('click', () => {
  els.sizeSel.value = String(settings.size);
  els.diffSel.value = settings.difficulty;
  els.newDlg.showModal();
});
els.startBtn.addEventListener('click', (e) => {
  e.preventDefault();
  settings.size = +els.sizeSel.value;
  settings.difficulty = els.diffSel.value;
  saveSettings();
  els.newDlg.close();
  startGame(randomCaseNumber(), settings.size, settings.difficulty);
  say('New case opened. Good luck, detective.');
});
els.helpBtn.addEventListener('click', () => {
  els.legend.innerHTML = legendHtml(view);
  els.helpDlg.showModal();
});
els.winNew.addEventListener('click', () => {
  els.winDlg.close();
  startGame(randomCaseNumber(), game.p.size, game.p.difficulty);
});
els.shareBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    say('Link to this case copied.', 'good');
  } catch {
    say(location.href);
  }
});
// ---------- light / dark ----------
const themeBtn = $('themeBtn');
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
function applyColorMode(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  const label = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  themeBtn.title = label;
  themeBtn.setAttribute('aria-label', label);
}
applyColorMode(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyColorMode(next);
  try { localStorage.setItem('balash:colorMode', next); } catch {}
});
// Follow the system setting until the player picks a mode themselves.
darkQuery.addEventListener('change', (e) => {
  let saved = null;
  try { saved = localStorage.getItem('balash:colorMode'); } catch {}
  if (!saved) applyColorMode(e.matches ? 'dark' : 'light');
});

document.querySelectorAll('dialog').forEach((d) => {
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => d.close()));
});

// ---------- timer ----------
setInterval(() => {
  if (!game || game.won || document.visibilityState !== 'visible') return;
  game.elapsed++;
  els.timer.textContent = formatTime(game.elapsed);
  if (game.elapsed % 5 === 0) saveGame();
}, 1000);

// ---------- helpers ----------
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function cap(s) { return s[0].toUpperCase() + s.slice(1); }

boot();
if (!store.get('balash:seenHelp')) {
  store.set('balash:seenHelp', true);
  els.legend.innerHTML = legendHtml(view);
  els.helpDlg.showModal();
}
