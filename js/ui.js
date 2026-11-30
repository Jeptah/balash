// Rendering: board, clue tiles, clue sentences.
// `view` comes from resolveView(theme, puzzle): view.items[r][i] = {icon, n, hue}.

import { isSingle, bitIndex, CLUE_TYPES } from './logic.js';
import { iconSvg } from './icons.js';

const itemOf = (view, x) => view.items[x.r][x.i];
export const itemName = (view, x) => itemOf(view, x).n;
export const itemIcon = (view, x, cls) => iconSvg(itemOf(view, x).icon, cls);

function tok(view, x, extra = '') {
  const it = itemOf(view, x);
  return `<span class="tok ${extra}" style="--h:${it.hue}">${iconSvg(it.icon)}</span>`;
}

/** Same-column clues show their items top-to-bottom in board row order. */
export function displayItems(clue) {
  return CLUE_TYPES[clue.type].kind === 'vertical'
    ? clue.items.slice().sort((a, b) => a.r - b.r)
    : clue.items;
}

export function clueSentence(view, clue) {
  const [A, B, C] = displayItems(clue).map((x) => itemName(view, x));
  switch (clue.type) {
    case 'same': return `${A} and ${B} are in the same column.`;
    case 'same3': return `${A}, ${B} and ${C} are all in the same column.`;
    case 'notSame': return `${A} and ${B} are not in the same column.`;
    case 'adjacent': return `${A} is in a column right next to ${B} (either side).`;
    case 'notAdjacent': return `${A} is not in a column next to ${B}.`;
    case 'leftOf': return `${A} is somewhere to the left of ${B}.`;
    case 'between': return `${B} is between ${A} and ${C}, in three columns side by side (either order).`;
    case 'notBetween': return `${A} and ${C} have exactly one column between them, and ${B} is not in it.`;
    case 'given': return `${A} is in column ${clue.col + 1}.`;
  }
  return '';
}

export function clueTile(view, clue, k, done = false) {
  const [A, B, C] = displayItems(clue);
  const t = (x, e) => tok(view, x, e);
  let inner = '';
  switch (clue.type) {
    case 'same': inner = t(A) + t(B); break;
    case 'same3': inner = t(A) + t(B) + t(C); break;
    case 'notSame': inner = t(A) + '<span class="op no">≠</span>' + t(B); break;
    case 'adjacent': inner = t(A) + '<span class="op">↔</span>' + t(B); break;
    case 'notAdjacent': inner = t(A) + '<span class="op no strike">↔</span>' + t(B); break;
    case 'leftOf': inner = t(A) + '<span class="op">…</span>' + t(B); break;
    case 'between': inner = t(A) + t(B, 'mid') + t(C) + '<span class="badge" aria-hidden="true">⇄</span>'; break;
    case 'notBetween': inner = t(A) + t(B, 'mid x') + t(C) + '<span class="badge" aria-hidden="true">⇄</span>'; break;
  }
  const kind = CLUE_TYPES[clue.type].kind;
  const items = clue.items.map((x) => `${x.r}.${x.i}`).join(' ');
  const s = clueSentence(view, clue);
  return `<button class="clue ${kind} t-${clue.type}${done ? ' done' : ''}" data-k="${k ?? ''}" data-items="${items}" data-tip="${s}" aria-label="${s}" aria-pressed="${done}">${inner}</button>`;
}

export function renderClues(vEl, hEl, game, view) {
  const vertical = [], horizontal = [];
  game.p.clues.forEach((clue, k) => {
    (CLUE_TYPES[clue.type].kind === 'vertical' ? vertical : horizontal).push([clue, k]);
  });
  // Same-column clues sorted by the rows they involve (top row first), then by length.
  const rowsKey = (clue) => displayItems(clue).map((x) => x.r);
  vertical.sort(([a], [b]) => {
    const ra = rowsKey(a), rb = rowsKey(b);
    for (let j = 0; j < Math.min(ra.length, rb.length); j++) if (ra[j] !== rb[j]) return ra[j] - rb[j];
    return ra.length - rb.length;
  });
  const html = (list) => list.map(([clue, k]) => clueTile(view, clue, k, game.done.has(k))).join('');
  vEl.innerHTML = html(vertical) || '<p class="empty-note">None in this case.</p>';
  hEl.innerHTML = html(horizontal) || '<p class="empty-note">None in this case.</p>';
}

/** prev: the candidate grid from the last render, so only newly placed cells animate. */
export function renderBoard(el, game, view, prev = null) {
  const N = game.N;
  let html = '<div class="corner"></div>';
  for (let c = 0; c < N; c++) html += `<div class="colnum">${c + 1}</div>`;
  for (let r = 0; r < game.R; r++) {
    const cat = view.cats[r];
    html += `<div class="rowlabel" style="--h:${cat.hue}"><span>${cat.name}</span></div>`;
    for (let c = 0; c < N; c++) {
      const k = r * N + c, m = game.cand[k];
      if (isSingle(m)) {
        const i = bitIndex(m), it = view.items[r][i];
        const locked = game.locked.has(k);
        const fresh = prev && prev[k] !== m;
        html += `<div class="cell placed${locked ? ' locked' : ''}${fresh ? ' fresh' : ''}" style="--h:${cat.hue}" data-r="${r}" data-c="${c}" data-i="${i}" data-placed="1" role="img" aria-label="${it.n}${locked ? ' (given)' : ''}">${iconSvg(it.icon, 'ic big')}</div>`;
      } else {
        html += `<div class="cell${m ? '' : ' empty'}" style="--h:${cat.hue}">`;
        for (let i = 0; i < N; i++) {
          const on = (m >> i) & 1, it = view.items[r][i];
          html += `<button class="cand${on ? '' : ' off'}" data-r="${r}" data-c="${c}" data-i="${i}" aria-label="${it.n}${on ? '' : ' (ruled out)'}">${iconSvg(it.icon)}</button>`;
        }
        html += '</div>';
      }
    }
  }
  el.innerHTML = html;
}

export function legendHtml(view) {
  const rows = view.items.length;
  const A = { r: 0, i: 0 }, B = { r: Math.min(5, rows - 1), i: 1 }, C = { r: 1, i: 2 };
  const samples = [
    { type: 'same', items: [A, B] },
    { type: 'same3', items: [A, C, B] },
    { type: 'notSame', items: [A, B] },
    { type: 'adjacent', items: [A, B] },
    { type: 'notAdjacent', items: [A, B] },
    { type: 'leftOf', items: [A, B] },
    { type: 'between', items: [A, B, C] },
    { type: 'notBetween', items: [A, B, C] },
  ];
  return samples.map((s) => `<div class="legend-row">${clueTile(view, s, null)}<p>${clueSentence(view, s)}</p></div>`).join('');
}

export const formatTime = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const mm = h ? String(m).padStart(2, '0') : String(m);
  return `${h ? h + ':' : ''}${mm}:${String(sec).padStart(2, '0')}`;
};
