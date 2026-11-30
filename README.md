# Balash (בלש)

A logic deduction puzzle. Each row is a category (people, vehicles, jobs, homes, food, pets…), each column holds one item from every row, and graphical clues tell you how they relate. Rule things out until only the truth is left.

Plain HTML/CSS/JavaScript modules — no build step. Host the folder as-is (e.g. GitHub Pages).

## Run locally

ES modules need a web server (opening `index.html` from disk won't work):

```
python -m http.server 5173
```

Then open http://localhost:5173. Generator self-tests: http://localhost:5173/tests.html · Icon gallery: http://localhost:5173/icons.html · Icon/background contrast check: http://localhost:5173/contrast.html

## Layout

- `js/logic.js` — clue types, constraint propagation, logical solver, solution counter
- `js/generator.js` — builds a random solution, adds clues until it's logically solvable, prunes the extras
- `js/game.js` — player state, undo/redo, checking
- `js/ui.js`, `js/main.js` — rendering and input
- `js/themes.js` — item sets (8 categories × 8 items each, for boards 4×4 to 8×8); each puzzle picks N of the 8 items per row
- `js/icons.js` — hand-drawn SVG icons (48×48), installed once as a sprite of `<symbol>`s
- `js/main.js` `fit()` — sizes the board and clues to the window so nothing scrolls

Puzzles are deterministic: `?case=123&size=6&level=normal` always gives the same puzzle.
