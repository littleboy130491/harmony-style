# CSS authoring

Write CSS so a person can open a file, scan headings, and change layout without decoding the component.

## Class names

Readable, stable, job-based. BEM is the default:

| Piece | Pattern | Example |
|---|---|---|
| Block | `.name` | `.header` |
| Part | `.name__part` | `.header__nav` |
| Variant | `.name--job` | `.header--compact`, `.button--ghost` |
| State | `.is-open`, `[aria-expanded]` | not `.headerRed` |

Same name in HTML, CSS filename, and (if needed) the component name.

## File shape

Every file starts with a 3-line brief, then grouped selectors. Variants last.

```css
/* Header — site chrome
   Layout/structure: this file
   Color/type/space: styles/tokens.css */

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  padding: var(--space-4) var(--space-page);
  background: var(--color-surface);
}

.header__nav { display: flex; gap: var(--space-4); }

.header--compact { padding-block: var(--space-2); }
```

## Property order (inside a rule)

1. Display / position / flex / grid  
2. Size, padding, margin, gap  
3. Typography  
4. Color, border  
5. Radius, shadow, motion  

Skip empty groups. Do not alphabetize — scan by *job*.

## Comments users can trust

- File brief: what this is, what *not* to edit here
- `/* Nav */` before a cluster of related selectors
- No essays. No commented-out dumps

## Keep files small

If a widget needs more than ~one screen of CSS, split **parts** that are real sub-blocks (`header-nav.css` only if nav is reused). Do not split by property (`header-colors.css`).

## Utilities

`utilities.css` is a short list of token-backed helpers (`.u-wrap`, `.u-stack`). It is not a second design system. No `p-[23px]`-style classes.
