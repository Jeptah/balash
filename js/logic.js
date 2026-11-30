// Core puzzle logic: clue definitions, constraint propagation, solving.
//
// Board: R rows (categories) x N columns. Row r holds N distinct items (0..N-1),
// one per column. The candidate grid `cand` is a flat array of R*N bitmasks:
// bit i of cand[r*N + c] means "item i of row r may still be in column c".
//
// A clue references items as {r, i}. Every clue is a relation over the columns
// of its items; the solver enforces it by arc consistency (only keep a column for
// an item if some placement of the other items satisfies the relation).

export const isSingle = (m) => m !== 0 && (m & (m - 1)) === 0;
export const bitIndex = (m) => 31 - Math.clz32(m);
export const popcount = (m) => { let n = 0; while (m) { m &= m - 1; n++; } return n; };

export const CLUE_TYPES = {
  given:       { arity: 1, kind: 'given' },
  same:        { arity: 2, kind: 'vertical',   symmetric: true, rel: (a, b) => a === b },
  same3:       { arity: 3, kind: 'vertical',   symmetric: true, rel: (a, b, c) => a === b && b === c },
  notSame:     { arity: 2, kind: 'vertical',   symmetric: true, rel: (a, b) => a !== b },
  adjacent:    { arity: 2, kind: 'horizontal', symmetric: true, rel: (a, b) => Math.abs(a - b) === 1 },
  notAdjacent: { arity: 2, kind: 'horizontal', symmetric: true, rel: (a, b) => Math.abs(a - b) !== 1 },
  leftOf:      { arity: 2, kind: 'horizontal', rel: (a, b) => a < b },
  between:     { arity: 3, kind: 'horizontal', ends: true,
                 rel: (a, b, c) => (b === a + 1 && c === b + 1) || (b === a - 1 && c === b - 1) },
  notBetween:  { arity: 3, kind: 'horizontal', ends: true,
                 rel: (a, b, c) => Math.abs(a - c) === 2 && b !== (a + c) / 2 },
};

export const fullGrid = (R, N) => new Array(R * N).fill((1 << N) - 1);

export function posMask(cand, N, r, i) {
  const bit = 1 << i;
  let m = 0;
  for (let c = 0; c < N; c++) if (cand[r * N + c] & bit) m |= 1 << c;
  return m;
}

function restrict(cand, N, it, allowed) {
  const bit = 1 << it.i;
  let changed = false;
  for (let c = 0; c < N; c++) {
    const k = it.r * N + c;
    if (cand[k] & bit && !((allowed >> c) & 1)) {
      cand[k] &= ~bit;
      changed = true;
    }
  }
  return changed;
}

/** Applies one clue. Returns -1 on contradiction, 1 if something changed, 0 otherwise. */
export function applyClue(cand, N, clue) {
  const its = clue.items;
  if (clue.type === 'given') {
    const changed = restrict(cand, N, its[0], 1 << clue.col);
    return posMask(cand, N, its[0].r, its[0].i) ? (changed ? 1 : 0) : -1;
  }
  const rel = CLUE_TYPES[clue.type].rel;
  const masks = its.map((x) => posMask(cand, N, x.r, x.i));
  const sup = [0, 0, 0];

  if (its.length === 2) {
    const [A, B] = its;
    const sameRow = A.r === B.r;
    for (let a = 0; a < N; a++) {
      if (!((masks[0] >> a) & 1)) continue;
      for (let b = 0; b < N; b++) {
        if (!((masks[1] >> b) & 1)) continue;
        if (sameRow && a === b) continue;
        if (rel(a, b)) { sup[0] |= 1 << a; sup[1] |= 1 << b; }
      }
    }
  } else {
    const [A, B, C] = its;
    const ab = A.r === B.r, ac = A.r === C.r, bc = B.r === C.r;
    for (let a = 0; a < N; a++) {
      if (!((masks[0] >> a) & 1)) continue;
      for (let b = 0; b < N; b++) {
        if (!((masks[1] >> b) & 1) || (ab && a === b)) continue;
        for (let c = 0; c < N; c++) {
          if (!((masks[2] >> c) & 1) || (ac && a === c) || (bc && b === c)) continue;
          if (rel(a, b, c)) { sup[0] |= 1 << a; sup[1] |= 1 << b; sup[2] |= 1 << c; }
        }
      }
    }
  }

  let changed = false;
  for (let k = 0; k < its.length; k++) {
    if (!sup[k]) return -1;
    if (restrict(cand, N, its[k], sup[k])) changed = true;
  }
  return changed ? 1 : 0;
}

/**
 * Row rules: a placed item is removed from the rest of its row (naked single),
 * and an item that fits in only one cell of its row is placed there (hidden single).
 * Returns -1 on contradiction, 1 if changed, 0 otherwise.
 */
export function rowPass(cand, R, N) {
  let any = false;
  let changed = true;
  while (changed) {
    changed = false;
    for (let r = 0; r < R; r++) {
      const base = r * N;
      for (let c = 0; c < N; c++) {
        const m = cand[base + c];
        if (!m) return -1;
        if (isSingle(m)) {
          for (let d = 0; d < N; d++) {
            if (d !== c && cand[base + d] & m) { cand[base + d] &= ~m; changed = true; }
          }
        }
      }
      for (let i = 0; i < N; i++) {
        const bit = 1 << i;
        let count = 0, last = -1;
        for (let c = 0; c < N; c++) if (cand[base + c] & bit) { count++; last = c; }
        if (!count) return -1;
        if (count === 1 && cand[base + last] !== bit) { cand[base + last] = bit; changed = true; }
      }
    }
    if (changed) any = true;
  }
  return any ? 1 : 0;
}

/** Propagates row rules and all clues to a fixpoint. Mutates cand. Returns false on contradiction. */
export function propagate(cand, R, N, clues) {
  for (;;) {
    let changed = false;
    const rp = rowPass(cand, R, N);
    if (rp < 0) return false;
    for (const clue of clues) {
      const res = applyClue(cand, N, clue);
      if (res < 0) return false;
      if (res > 0) changed = true;
    }
    if (!changed) return true;
  }
}

export const isSolved = (cand) => cand.every(isSingle);

/** Pure logical solve (no guessing). */
export function solve(clues, R, N) {
  const cand = fullGrid(R, N);
  const ok = propagate(cand, R, N, clues);
  return { ok, solved: ok && isSolved(cand), cand };
}

/** Counts solutions by backtracking, stopping at `limit`. Used by tests to verify uniqueness. */
export function countSolutions(clues, R, N, limit = 2, cand = fullGrid(R, N)) {
  if (!propagate(cand, R, N, clues)) return 0;
  let best = -1, bestCount = 99;
  for (let k = 0; k < cand.length; k++) {
    const p = popcount(cand[k]);
    if (p > 1 && p < bestCount) { best = k; bestCount = p; }
  }
  if (best < 0) return 1;
  let total = 0;
  for (let m = cand[best]; m && total < limit; m &= m - 1) {
    const next = cand.slice();
    next[best] = m & -m;
    total += countSolutions(clues, R, N, limit - total, next);
  }
  return total;
}

/** Does the clue hold for a solution given as solCol[r][i] = column? */
export function holds(clue, solCol) {
  const cols = clue.items.map((x) => solCol[x.r][x.i]);
  if (clue.type === 'given') return cols[0] === clue.col;
  return CLUE_TYPES[clue.type].rel(...cols);
}

export function clueKey(clue) {
  const t = CLUE_TYPES[clue.type];
  let parts = clue.items.map((x) => `${x.r}.${x.i}`);
  if (t.symmetric) parts = parts.slice().sort();
  if (t.ends) { const [a, b, c] = parts; parts = a < c ? [a, b, c] : [c, b, a]; }
  return `${clue.type}:${parts.join(',')}${clue.type === 'given' ? '@' + clue.col : ''}`;
}
