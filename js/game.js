// Player state: the candidate grid, undo/redo, crossed-off clues, timer.

import { fullGrid, rowPass, isSingle, bitIndex } from './logic.js';

const HISTORY_LIMIT = 500;

export class Game {
  constructor(puzzle, saved = null) {
    this.p = puzzle;
    this.N = puzzle.size;
    this.R = puzzle.size;
    this.locked = new Set(puzzle.givens.map((g) => g.items[0].r * this.N + g.col));
    if (saved) {
      this.cand = saved.cand;
      this.history = saved.history || [];
      this.future = saved.future || [];
      this.done = new Set(saved.done || []);
      this.elapsed = saved.elapsed || 0;
      this.won = !!saved.won;
    } else {
      this.cand = this.initialGrid();
      this.history = [];
      this.future = [];
      this.done = new Set();
      this.elapsed = 0;
      this.won = false;
    }
  }

  initialGrid() {
    const cand = fullGrid(this.R, this.N);
    for (const g of this.p.givens) cand[g.items[0].r * this.N + g.col] = 1 << g.items[0].i;
    rowPass(cand, this.R, this.N);
    return cand;
  }

  serialize() {
    return {
      puzzle: this.p,
      cand: this.cand,
      history: this.history,
      future: this.future,
      done: [...this.done],
      elapsed: this.elapsed,
      won: this.won,
    };
  }

  commit(next, autoTidy) {
    if (autoTidy) rowPass(next, this.R, this.N);
    if (next.every((m, k) => m === this.cand[k])) return false;
    this.history.push(this.cand);
    if (this.history.length > HISTORY_LIMIT) this.history.shift();
    this.future = [];
    this.cand = next;
    return true;
  }

  /** Rule out a candidate, or bring it back if it was ruled out. */
  toggle(r, c, i, autoTidy) {
    const k = r * this.N + c;
    if (this.locked.has(k)) return false;
    const m = this.cand[k], bit = 1 << i;
    const next = this.cand.slice();
    if (m & bit) {
      if (m === bit) return false; // never empty a cell
      next[k] &= ~bit;
    } else {
      next[k] |= bit;
    }
    return this.commit(next, autoTidy);
  }

  /** Declare that item i is in this cell. Returns false (and why) if not possible. */
  place(r, c, i, autoTidy) {
    const k = r * this.N + c, bit = 1 << i;
    if (this.locked.has(k) || this.cand[k] === bit) return { ok: false };
    for (let d = 0; d < this.N; d++) {
      if (d !== c && this.cand[r * this.N + d] === bit) return { ok: false, reason: 'placed-elsewhere', col: d };
    }
    const next = this.cand.slice();
    next[k] = bit;
    for (let d = 0; d < this.N; d++) if (d !== c) next[r * this.N + d] &= ~bit;
    for (let d = 0; d < this.N; d++) if (!next[r * this.N + d]) return { ok: false, reason: 'empties-cell', col: d };
    return { ok: this.commit(next, autoTidy) };
  }

  /** Clear a placed cell back to every item not placed elsewhere in its row. */
  unplace(r, c) {
    const k = r * this.N + c;
    if (this.locked.has(k) || !isSingle(this.cand[k])) return false;
    let m = (1 << this.N) - 1;
    for (let d = 0; d < this.N; d++) {
      const o = this.cand[r * this.N + d];
      if (d !== c && isSingle(o)) m &= ~o;
    }
    const next = this.cand.slice();
    next[k] = m;
    return this.commit(next, false);
  }

  restart() {
    return this.commit(this.initialGrid(), false);
  }

  undo() {
    if (!this.history.length) return false;
    this.future.push(this.cand);
    this.cand = this.history.pop();
    return true;
  }

  redo() {
    if (!this.future.length) return false;
    this.history.push(this.cand);
    this.cand = this.future.pop();
    return true;
  }

  isComplete() { return this.cand.every(isSingle); }

  isCorrect() {
    return this.cand.every((m, k) => isSingle(m) && bitIndex(m) === this.p.solution[Math.floor(k / this.N)][k % this.N]);
  }

  /** Cells where the correct item has been ruled out. */
  mistakes() {
    const out = [];
    this.cand.forEach((m, k) => {
      const truth = this.p.solution[Math.floor(k / this.N)][k % this.N];
      if (!(m & (1 << truth))) out.push(k);
    });
    return out;
  }

  progress() {
    return this.cand.filter(isSingle).length / this.cand.length;
  }
}
