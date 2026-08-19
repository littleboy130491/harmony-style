# Typography

## Families (primitives → semantics)

| Primitive | Semantic | Use |
|---|---|---|
| `--font-sans` | `--font-body` | Body, UI |
| `--font-serif` or `--font-display` | `--font-heading` | Titles |
| `--font-mono` | `--font-code` | Code, tabs |

Load fonts in **one** place (tokens / document head). Components never declare `font-family: "Inter"`.

A site may use **one or two** families. A third needs a written reason.

## Scale (semantics)

Named steps, not one-off `px`:

`--text-xs` `--text-sm` `--text-md` `--text-lg` `--text-xl` `--text-2xl` `--text-3xl`

Pair each size with a line-height token (`--leading-tight`, `--leading-normal`, `--leading-loose`).

## Weight and tracking

Use a short weight set: `regular`, `medium`, `semibold`. Letter-spacing only on headings if the brand needs it — as tokens, not per heading.

## Do / don't

```css
/* don't */
h1 { font-family: Georgia, serif; font-size: 42px; }

/* do */
h1 {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  line-height: var(--leading-tight);
}
```
