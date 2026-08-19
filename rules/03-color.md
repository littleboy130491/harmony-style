# Color

## Palette (primitives)

Keep a short scale per hue: `50–900` or `100 / 300 / 500 / 700 / 900`. Do not add a new hex because a mock looks “a bit darker.”

Typical hues: `neutral`, `brand`, `accent`, plus `success`, `warning`, `danger`.

## Roles (semantics)

| Token | Use |
|---|---|
| `--color-bg` | Page background |
| `--color-surface` | Cards, panels |
| `--color-text` | Default copy |
| `--color-text-muted` | Secondary copy |
| `--color-border` | Default strokes |
| `--color-action` | Primary actions |
| `--color-action-text` | Text on primary actions |
| `--color-danger` | Errors, destructive |
| `--color-focus` | Focus ring |

Add roles only when a **new meaning** appears (e.g. `--color-on-sale`). Do not add `--color-hero-button-2`.

## Contrast

Text and interactive roles must stay readable on their paired backgrounds. If a theme rebinds `--color-bg`, also check `--color-text`.

## Do / don't

```css
/* don't — hex in a component */
.card { background: #f8f5f0; color: #1a1a1a; }

/* do — semantic tokens */
.card { background: var(--color-surface); color: var(--color-text); }
```
