# Global vs scoped

Change **as high as the meaning lives**. Do not restyle a leaf if the whole product should move.

## Ladder (widest → narrowest)

1. **Global tokens** — brand defaults for the whole site
2. **Theme** — e.g. dark mode, seasonal skin (`[data-theme="dark"]`)
3. **Region** — a page, section, or feature (`[data-scope="marketing"]`)
4. **Component variant** — `primary` / `ghost`, not a new palette
5. **One-off** — last resort; must be a named exception, not a raw value

## How a scoped change works

Rebind **semantic** tokens inside a scope. Children inherit. Do not rewrite every child selector.

```css
:root {
  --color-action: var(--blue-600);
}

[data-scope="docs"] {
  --color-action: var(--neutral-900);
  --font-heading: var(--font-sans);
}
```

```html
<main data-scope="docs">…</main>
```

## When to use each

| Need | Where |
|---|---|
| New brand blue | Global primitive + `--color-action` |
| Dark mode | Theme rebinds semantics |
| Landing page feels louder | Region scope on that page |
| One button is quieter | Variant (`ghost`), still semantic |
| Designer wants 13px on *this* card | No — pick the nearest space step or add a named semantic if the job is real |

## Forbidden scoping

- Wrapping a hex in a component class and calling it “scoped”
- Duplicating a whole stylesheet per page
- `!important` to beat the token system
