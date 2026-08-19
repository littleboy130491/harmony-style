# User change map

Users should not open components to restyle the site. Edit the tokens file (or a named scope).

## Where files live

Full tree and load order: `11-css-tree.md`. Until it exists, **create `styles/tokens.css` and `styles/index.css` first**, then add named files — never a dump of rules in the component.

```
styles/
  index.css              ← imports only
  tokens.css             ← edit brand first
  tokens.theme.css
  tokens.scopes.css
  base.css
  layout.css
  components/{name}.css
  sections/{name}.css
  utilities.css
```

## I want to change…

| Change | Edit | Do not edit |
|---|---|---|
| Brand / primary color | primitive hue + `--color-action` (and related) in `tokens.css` | Buttons, links, one by one |
| Page background / text | `--color-bg`, `--color-text` | Every section |
| Fonts | `--font-sans` / `--font-display`, then `--font-body` / `--font-heading` | Each heading tag |
| Body size | `--text-md` (and scale if the whole type ramp should move) | Random tags |
| Tight / roomy layout | `--space-page`, `--space-section`, `--space-stack` | Each section’s padding |
| Roundness | `--radius-sm/md/lg` | Each card |
| Dark mode | `tokens.theme.css` semantic rebinds | Duplicate components |
| Only the marketing pages | `[data-scope="marketing"]` in `tokens.scopes.css` | A one-off CSS file of hex |
| Header / footer layout | `styles/components/header.css` (or `layout.css` for page shell) | The React/HTML file |
| Hero / a page region | `styles/sections/{name}.css` | Inline styles or a new palette |
| Default heading / link look | `base.css` | Every section |
| One noisy component | Existing variant in that component’s CSS, or a named semantic | Inline styles |

## Rule for agents

When the user says “make it more blue / use serif / more padding / move the header”:

1. Identify the **layer** (token vs this-file layout)
2. Brand/type/space → tokens; structure → `styles/components|sections|{name}.css`
3. Show the user **which files and token names** moved

Do not scatter the change across markup or JS.
