# Spacing

One scale. No random `13px` padding.

## Scale (primitives)

Prefer a 4px base:

| Token | Value |
|---|---|
| `--space-0` | 0 |
| `--space-1` | 0.25rem |
| `--space-2` | 0.5rem |
| `--space-3` | 0.75rem |
| `--space-4` | 1rem |
| `--space-6` | 1.5rem |
| `--space-8` | 2rem |
| `--space-12` | 3rem |
| `--space-16` | 4rem |
| `--space-24` | 6rem |

## Semantics (optional)

Name **repeating layout jobs**:

| Token | Typical binding |
|---|---|
| `--space-page` | Page gutter |
| `--space-section` | Vertical section gap |
| `--space-stack` | Default block gap |
| `--space-inline` | Default control padding |

## Rules

- Margin, padding, gap, and inset use the scale (or a semantic that points at it).
- Adjacent values should jump **steps on the scale**, not arbitrary pixels.
- Full-bleed / 100vh layout is structure, not a spacing token — still no magic inner padding.

```css
/* don't */
.section { padding: 47px 22px; gap: 18px; }

/* do */
.section { padding: var(--space-section) var(--space-page); gap: var(--space-stack); }
```
