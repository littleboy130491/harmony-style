# CSS tree

Users edit **named CSS files**, not markup and not a single dump. One job per file. One entry that only imports.

## Folder

```
styles/
  index.css                 ← imports only; app loads this file
  tokens.css                ← primitives + default semantics
  tokens.theme.css          ← [data-theme] rebinds
  tokens.scopes.css         ← [data-scope] rebinds
  base.css                  ← reset, html/body, headings, links, images
  layout.css                ← page shell: wrap, header/main/footer slots, grid
  components/               ← reusable widgets (one file each)
    button.css
    card.css
    header.css
  sections/                 ← page regions that are not generic widgets
    hero.css
    features.css
  utilities.css             ← last; token-backed helpers only
```

Do not add a second tree (`src/Button.module.css` *and* `styles/components/button.css`). Pick this tree.

## Load order (`index.css`)

```css
@import "./tokens.css";
@import "./tokens.theme.css";
@import "./tokens.scopes.css";
@import "./base.css";
@import "./layout.css";
@import "./components/button.css";
@import "./components/card.css";
@import "./components/header.css";
@import "./sections/hero.css";
@import "./utilities.css";
```

Order is tokens → theme → scopes → base → layout → components → sections → utilities. Never reverse it.

Optional `@layer` names, same order: `tokens`, `base`, `layout`, `components`, `sections`, `utilities`.

## What goes where

| Kind of CSS | File |
|---|---|
| Hex, font stacks, scales | `tokens.css` |
| Dark / seasonal rebinds | `tokens.theme.css` |
| Page/region rebinds | `tokens.scopes.css` |
| Element defaults (`h1`, `a`, `p`) | `base.css` |
| Page width, columns, sticky chrome | `layout.css` |
| Button, card, nav, input | `styles/components/{name}.css` |
| Hero, pricing, FAQ block | `styles/sections/{name}.css` |
| `.u-sr-only`, `.u-wrap` | `utilities.css` |

## Rules

- **One component or section → one CSS file** named after the class (`.header` → `header.css`).
- **No CSS in JS/TSX** (no `style={{}}`, styled-components, Emotion). Markup uses classes; CSS lives here.
- **No giant `app.css`**. If a file mixes tokens, layout, and widgets, split it.
- **No CSS Modules hashes** as the public name. Classes must be grep-able: `.button`, not `.Button_a3x`.
- Framework code may **import `styles/index.css` once**. It must not invent a parallel stylesheet.
