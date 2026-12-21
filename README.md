# Kulkedja

A marble chain-reaction puzzle. Fire a marble into a tube whose back marble has the same colour, push out the marble at the top, and let the chain roll round the loop and into the next tube. Fill a tube with one colour and it rolls away. Aim with a pendulum sight, use the hint button when stuck. In English and Swedish.

Play it: https://marcusmedina.github.io/kulkedja/

One self-contained `index.html`, no build step, no external requests.

☕ [Buy me a coffee](https://ko-fi.com/marcusmedina)

## Development

The game is one self-contained `index.html`, built from `src/`:

- `src/logic.js`: pure game rules, level generator and solver (also runs in Node)
- `src/game.js`: UI, animation, effects, aiming, autopilot, texts in English and Swedish
- `src/head.html`: markup and CSS
- `build.py`: `python3 build.py` assembles `index.html`. The SEO and noscript blocks are kept from the existing `index.html`, so whatever `pages-seo` writes survives a rebuild.
- `src/test.js`: `cd src && node test.js` prints how many random levels are solvable and how long the chains get.
