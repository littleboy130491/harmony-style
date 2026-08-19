# Forbidden (AI drift)

These are the usual ways generated CSS becomes unmanageable.

## Values

| Don't | Do |
|---|---|
| `#3b82f6`, `rgb(…)` in UI | `var(--color-action)` |
| `font-family: Inter, …` in UI | `var(--font-body)` |
| `padding: 23px` | `padding: var(--space-4)` |
| `font-size: 17px` | `font-size: var(--text-md)` |
| `border-radius: 11px` | `var(--radius-md)` |
| One-off `box-shadow` | `var(--shadow-sm)` |
| `transition: all 0.3s ease` | duration + ease tokens, specific properties |

## Structure

| Don't | Do |
|---|---|
| Hex inside a “token” on the component | Tokens file only |
| New color because the mock is slightly off | Nearest existing step |
| Page-specific CSS file that redefines the brand | `[data-scope]` rebind |
| Inline `style="…"`, CSS-in-JS, hashed CSS Modules | `styles/` + stable classes |
| One giant stylesheet or styles inside TSX | `11-css-tree.md` |
| Utility soup that bakes in values (`p-[23px]`, `text-[#3b82f6]`) | Token-backed utilities or CSS vars |

## Exceptions

Raw values are allowed **only** in:

1. The global tokens file (primitives)
2. A documented theme/scope block that **rebinds** semantics (still via primitives)

If you need a new value, **name it and add it to the right layer** — then use the name.
