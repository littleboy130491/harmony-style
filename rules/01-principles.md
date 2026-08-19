# Principles

1. **Tokens over values.** Components use names (`--color-text`, `space.4`). Never raw hex, `px`, or font names.
2. **Semantic over raw.** UI binds to *meaning* (`--color-danger`), not a swatch (`--red-500`).
3. **One source of truth.** Brand values exist in the tokens file once. Copying a value is a bug.
4. **Scope, don't duplicate.** Local look = a scoped token override, not a one-off style.
5. **Users edit CSS files, not markup.** Color, type, and space → tokens. Layout of a block → that block’s CSS file. Never hunt `style=` or JS.
6. **Predictable CSS tree.** One `styles/` folder, one file per widget/section, one `index.css` that only imports. See `11-css-tree.md`.
7. **Small scales.** Limited steps for space, type, radius, shadow. New steps need a reason.
8. **Same job, same token.** Two buttons that mean the same action share the same semantic tokens.

## Decision test

Before adding a visual value, ask:

1. Does a token already exist? → use it
2. Is this a new **global** brand fact? → add a primitive + semantic token
3. Is this a **local** exception? → scoped override of an existing semantic token
4. None of the above? → do not add the value
