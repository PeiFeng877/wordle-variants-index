# Latest Wordle Variants & Reverse Word Games

A maintained directory of active Wordle variants, reverse-wordle experiments, and adjacent daily
browser games.

The repo has two public outputs:

- `README.md` for GitHub-native discovery
- `docs/` for GitHub Pages publishing

The single source of truth is [`data/games.json`](data/games.json). Edit that file, then run
`npm run generate` to refresh both the README block and the static site.

## Repository Structure

- [`data/games.json`](data/games.json): catalog source
- [`scripts/generate.mjs`](scripts/generate.mjs): rebuilds README and `docs/index.html`
- [`scripts/validate-links.mjs`](scripts/validate-links.mjs): checks outbound links
- [`docs/`](docs/): GitHub Pages output

## Local Workflow

```bash
npm install
npm run generate
npm run validate:links
```

To preview the static site locally:

```bash
cd docs
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## GitHub Pages

Use the `main` branch with `/docs` as the Pages source.

**Last directory verification:** `2026-04-17`

<!-- GENERATED:START -->
## Featured Reverse Wordle

**Dont wordle pro** is the maintainer's featured reverse-wordle pick in this directory. It keeps
the anti-wordle tension, but pushes the format toward a larger legal word bank and more believable
survival paths.

- Explainer: [How reverse Wordle works](https://www.dontwordle.top/blog/what-is-dont-wordle)
- Positioning note: this repo is editorial first, product second. Dont wordle pro is disclosed as
  the maintainer's pick rather than blended invisibly into the rest of the list.

## Recently Verified

These are active games in this catalog with launch-era tags from 2024-2026, then verified again on
`2026-04-17`.

| Game | Category | Platform | Notes |
| --- | --- | --- | --- |
| [Wormle](https://www.wormle.com) | logic/grid | Web | A newer daily word game that mixes word association with spatial reasoning instead of straight letter deduction. |
| [Sharp Words](https://www.sharpwords.app) | logic/grid | Multi-platform | A word puzzle that blends crossword instincts with constrained guessing, then stretches across web and mobile. |
| [TimeSwipe](https://play.timeswipe.fun) | trivia | Multi-platform | A timeline guessing game where you decide whether a historical event happened before or after the shown year. |
| [Mapl](https://mapl.life) | geography | Web | A recent map-guessing game that strips locations into a more graphic visual challenge than ordinary geography trivia. |

## Directory

Catalog scope today: **18** total entries, **17** non-owned games,
and **18** links currently marked active.

### reverse/anti-wordle

- [Dont wordle pro](https://www.dontwordle.top) — A reverse Wordle where every legal clue narrows the answer, but your objective is to survive six rows without ever typing it. _Web · Active · Last verified 2026-04-17_
- [Antiwordle](https://www.antiwordle.com) — The classic opposite-objective Wordle spin-off where the board keeps forcing information onto you until you eventually lose. _Web · Active · Last verified 2026-04-17_
- [Evil Wordle](https://swag.github.io/evil-wordle/) — An adversarial Wordle that keeps shifting toward harder answers instead of cooperating with the solver. _Web · Active · Last verified 2026-04-17_

### geography

- [Worldle](https://worldle.teuteuf.fr) — One of the clearest post-Wordle hits: identify a country from its outline, then refine the guess with geography clues. _Multi-platform · Active · Last verified 2026-04-17_
- [Wardle](https://wardle.puntofisso.net) — A UK-local-government twist on geography guessing that narrows the map challenge into a more specialized regional niche. _Web · Active · Last verified 2026-04-17_
- [Mapl](https://mapl.life) — A recent map-guessing game that strips locations into a more graphic visual challenge than ordinary geography trivia. _Web · Active · Last verified 2026-04-17_
- [Tradle](https://games.oec.world/en/tradle/) — A trade-data spin on geography games where you infer the country from export composition rather than shape alone. _Web · Active · Last verified 2026-04-17_

### trivia

- [TimeSwipe](https://play.timeswipe.fun) — A timeline guessing game where you decide whether a historical event happened before or after the shown year. _Multi-platform · Active · Last verified 2026-04-17_

### image/media

- [Actorle](https://actorle.com) — A film-and-TV guessing game that turns actor recognition into a clue ladder rather than a pure fandom quiz. _Web · Active · Last verified 2026-04-17_

### logic/grid

- [Wormle](https://www.wormle.com) — A newer daily word game that mixes word association with spatial reasoning instead of straight letter deduction. _Web · Active · Last verified 2026-04-17_
- [Sharp Words](https://www.sharpwords.app) — A word puzzle that blends crossword instincts with constrained guessing, then stretches across web and mobile. _Multi-platform · Active · Last verified 2026-04-17_
- [Crossherd](https://crossherd.clevergoat.com) — A fast daily mini-crossword that leans more into speed and clean pattern recognition than sprawling clue density. _Web · Active · Last verified 2026-04-17_
- [Stacked](https://stacked.clevergoat.com) — A word-grouping game that asks you to uncover hidden category structure across groups of different sizes. _Web · Active · Last verified 2026-04-17_
- [Proximity](https://proximity.clevergoat.com) — A semantic guessing game that scores how close your word meaning is to the hidden target rather than matching letters. _Web · Active · Last verified 2026-04-17_
- [Flipple](https://flipple.clevergoat.com) — A word-ladder-style puzzle about transforming one word into another through valid intermediate steps. _Web · Active · Last verified 2026-04-17_

### math/number

- [Angle](https://angle.wtf) — A lightweight number-estimation game where the whole challenge is reading and naming a visual angle precisely. _Web · Active · Last verified 2026-04-17_
- [Addle](https://alex.strinka.net) — A math-wordle hybrid that swaps letters for an addition equation while preserving the familiar clue-driven rhythm. _Web · Active · Last verified 2026-04-17_

### niche fandom

- [Scrandle](https://scrandle.com) — A daily comparison game built around football-stadium food, community taste, and internet culture energy. _Web · Active · Last verified 2026-04-17_

## Contribute

Pull requests are welcome, but keep the repo useful as a maintained directory instead of a raw link
dump.

- Add or edit entries only in `data/games.json`
- Include a real one-sentence description
- Include `lastVerified` in `YYYY-MM-DD` format
- Keep categories and platforms inside the published schema
- Do not add extra links that point unrelated rows at the maintainer's own product

## Local Workflow

```bash
npm run generate
npm run validate:links
```
<!-- GENERATED:END -->
