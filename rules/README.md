# Harmony style rules

AI-generated sites drift because every component invents its own color, font, and spacing. These rules keep style **token-first**, **scoped**, and **user-editable**.

## Scan this first

| I want to… | Open |
|---|---|
| Understand the system | `01-principles.md` |
| Change a color / font / space **everywhere** | `10-change-map.md` then tokens file |
| Change layout of a block | `11-css-tree.md` + that block’s CSS file |
| Change one page or component look | `07-scope.md` |
| Know what AI must not do | `09-forbidden.md` |

## Chunks

| File | Concern |
|---|---|
| `01-principles.md` | Non-negotiables |
| `02-token-layers.md` | Primitive → semantic → component |
| `03-color.md` | Palette and roles |
| `04-typography.md` | Fonts and type scale |
| `05-spacing.md` | Space scale |
| `06-shape-motion.md` | Radius, shadow, motion |
| `07-scope.md` | Global vs scoped |
| `08-components.md` | How UI consumes tokens |
| `09-forbidden.md` | Anti-patterns |
| `10-change-map.md` | User edit map |
| `11-css-tree.md` | Folders, files, load order |
| `12-css-authoring.md` | Class names, file shape, property order |

## Source of truth

Brand **values** live in `styles/tokens.css`. Layout and widget **structure** live in named files under `styles/` (see `11-css-tree.md`). Markup does not own either.
