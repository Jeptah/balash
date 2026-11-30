// Puzzle generator: random solution -> add true clues until the logical solver
// can finish -> remove every clue that isn't needed.

import { mulberry32, hashString, randInt, shuffle, pick, weighted } from './rng.js';
import { fullGrid, propagate, isSolved, solve, clueKey, isSingle } from './logic.js';

export const DIFFICULTIES = ['easy', 'normal', 'hard'];

const WEIGHTS = {
  easy:   { given: 1.5, same: 4,   same3: 1.5, notSame: 1.5, adjacent: 3, notAdjacent: 1.5, leftOf: 2,   between: 3,   notBetween: 1 },
  normal: { given: 1,   same: 3,   same3: 1,   notSame: 2,   adjacent: 3, notAdjacent: 2,   leftOf: 3,   between: 3,   notBetween: 2 },
  hard:   { given: 0.3, same: 1.5, same3: 0.5, notSame: 2.5, adjacent: 3, notAdjacent: 3,   leftOf: 3.5, between: 2.5, notBetween: 3 },
};

function makeClue(type, rng, R, N, solItem) {
  const item = (r, c) => ({ r, i: solItem[r][c] });
  const distinctRows = (k) => shuffle(rng, [...Array(R).keys()]).slice(0, k);
  const anyRow = () => randInt(rng, R);

  switch (type) {
    case 'given': {
      const r = anyRow(), c = randInt(rng, N);
      return { type, items: [item(r, c)], col: c };
    }
    case 'same': {
      if (R < 2) return null;
      const c = randInt(rng, N), [r1, r2] = distinctRows(2);
      return { type, items: [item(r1, c), item(r2, c)] };
    }
    case 'same3': {
      if (R < 3) return null;
      const c = randInt(rng, N), [r1, r2, r3] = distinctRows(3);
      return { type, items: [item(r1, c), item(r2, c), item(r3, c)] };
    }
    case 'notSame': {
      if (R < 2) return null;
      const [r1, r2] = distinctRows(2);
      const c1 = randInt(rng, N), c2 = (c1 + 1 + randInt(rng, N - 1)) % N;
      return { type, items: [item(r1, c1), item(r2, c2)] };
    }
    case 'adjacent': {
      let c1 = randInt(rng, N - 1), c2 = c1 + 1;
      if (rng() < 0.5) [c1, c2] = [c2, c1];
      return { type, items: [item(anyRow(), c1), item(anyRow(), c2)] };
    }
    case 'notAdjacent': {
      const r1 = anyRow(), r2 = anyRow(), c1 = randInt(rng, N);
      const opts = [];
      for (let c = 0; c < N; c++) if (Math.abs(c - c1) !== 1 && !(r1 === r2 && c === c1)) opts.push(c);
      if (!opts.length) return null;
      return { type, items: [item(r1, c1), item(r2, pick(rng, opts))] };
    }
    case 'leftOf': {
      const c1 = randInt(rng, N - 1), c2 = c1 + 1 + randInt(rng, N - 1 - c1);
      return { type, items: [item(anyRow(), c1), item(anyRow(), c2)] };
    }
    case 'between': {
      if (N < 3) return null;
      const m = 1 + randInt(rng, N - 2);
      let a = m - 1, c = m + 1;
      if (rng() < 0.5) [a, c] = [c, a];
      return { type, items: [item(anyRow(), a), item(anyRow(), m), item(anyRow(), c)] };
    }
    case 'notBetween': {
      if (N < 3) return null;
      let a = randInt(rng, N - 2), c = a + 2;
      const m = a + 1;
      if (rng() < 0.5) [a, c] = [c, a];
      const rA = anyRow(), rB = anyRow(), rC = anyRow();
      const opts = [];
      for (let x = 0; x < N; x++) {
        if (x === m) continue;
        if (rB === rA && x === a) continue;
        if (rB === rC && x === c) continue;
        opts.push(x);
      }
      return { type, items: [item(rA, a), item(rB, pick(rng, opts)), item(rC, c)] };
    }
  }
  return null;
}

export function generate({ seed, size = 6, difficulty = 'normal', pool = 8 }) {
  const R = size, N = size;
  const rng = mulberry32(hashString(`balash-${seed}-${size}-${difficulty}`));
  const weights = WEIGHTS[difficulty] || WEIGHTS.normal;

  // Which N of the `pool` theme items each row uses this time.
  const picks = [];
  for (let r = 0; r < R; r++) picks.push(shuffle(rng, [...Array(pool).keys()]).slice(0, N).sort((a, b) => a - b));

  // solItem[r][c] = item in row r, column c
  const solItem = [];
  for (let r = 0; r < R; r++) solItem.push(shuffle(rng, [...Array(N).keys()]));

  // 1. Add clues that make progress until the logical solver finishes.
  let cand = fullGrid(R, N);
  const clues = [];
  const keys = new Set();
  let fails = 0;
  while (!isSolved(cand)) {
    let clue;
    if (fails > 300) {
      // Safety net: reveal an unsolved cell.
      const open = [];
      cand.forEach((m, k) => { if (!isSingle(m)) open.push(k); });
      const k = pick(rng, open), r = Math.floor(k / N), c = k % N;
      clue = { type: 'given', items: [{ r, i: solItem[r][c] }], col: c };
    } else {
      clue = makeClue(weighted(rng, weights), rng, R, N, solItem);
    }
    if (!clue) { fails++; continue; }
    const key = clueKey(clue);
    if (keys.has(key)) { fails++; continue; }
    const next = cand.slice();
    const all = clues.concat(clue);
    if (!propagate(next, R, N, all)) throw new Error('Generator produced a false clue');
    if (next.every((m, k) => m === cand[k])) { fails++; continue; }
    clues.push(clue);
    keys.add(key);
    cand = next;
    fails = 0;
  }

  // 2. Remove clues that aren't needed. Try givens first so the board starts emptier.
  const givens = shuffle(rng, clues.filter((c) => c.type === 'given'));
  const others = shuffle(rng, clues.filter((c) => c.type !== 'given'));
  let kept = clues.slice();
  for (const clue of [...givens, ...others]) {
    const trial = kept.filter((x) => x !== clue);
    if (solve(trial, R, N).solved) kept = trial;
  }

  // 3. Easy puzzles get some redundant clues back: more ways in, shorter chains.
  if (difficulty === 'easy') {
    const removed = shuffle(rng, others.filter((c) => !kept.includes(c)));
    kept = kept.concat(removed.slice(0, Math.ceil(removed.length * 0.5)));
  }

  return {
    seed,
    size,
    difficulty,
    picks,
    solution: solItem,
    givens: kept.filter((c) => c.type === 'given'),
    clues: shuffle(rng, kept.filter((c) => c.type !== 'given')),
  };
}
