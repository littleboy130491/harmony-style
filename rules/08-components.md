# Components

Components **consume** tokens. They do not **own** brand. Their CSS lives in `styles/components/{name}.css`, not in the component module.

## Allowed on a component

- Layout (display, flex/grid, alignment)
- Token references for color, type, space, radius, shadow, motion
- Variants that swap **which semantic token** is used

## Not allowed

- Hex, `rgb()`, `hsl()` (except inside the tokens file)
- Literal `px` / `rem` for space or type (except in the tokens file)
- `font-family` names
- Extra radius/shadow recipes
- Copy-pasted “unique” styles that duplicate an existing variant

## Variants

Name the **job**, not the look.

```css
.button { background: var(--color-action); color: var(--color-action-text); }
.button--ghost { background: transparent; color: var(--color-action); }
.button--danger { background: var(--color-danger); color: var(--color-on-danger); }
```

Bad: `.button--blue`, `.button--that-hero-one`.

## States

Hover, focus, disabled: darker/lighter **steps of the same role**, or dedicated semantics (`--color-action-hover`). Never a random hex.

## Checklist before shipping a component

- [ ] No raw visual values
- [ ] Uses existing type and space steps
- [ ] New look is a variant or a scope, not a fork
- [ ] A user can restyle it by editing tokens only
