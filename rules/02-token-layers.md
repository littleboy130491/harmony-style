# Token layers

Three layers. Never skip from primitive straight into a component.

```
primitive  →  semantic  →  component
(swatch)      (role)        (usage)
```

## Primitive

Raw, nameless facts. Not used in UI.

```css
--blue-600: #2563eb;
--font-sans: "Source Sans 3", system-ui, sans-serif;
--space-4: 1rem;
```

## Semantic

Meaning in the product. This is what UI uses.

```css
--color-action: var(--blue-600);
--color-text: var(--neutral-900);
--font-body: var(--font-sans);
--space-section: var(--space-16);
```

## Component

Optional aliases for a specific widget. Point at semantic tokens only.

```css
.button {
  background: var(--color-action);
  padding-inline: var(--space-4);
}
```

## Rules

- Primitives never appear in components.
- Semantics never contain raw values except at definition time (and even then prefer primitives).
- New component styles **compose** existing semantics. They do not invent a fourth palette.
- Themes and scopes **rebind semantics** (`--color-action: var(--teal-600)`), they do not restyle each widget.
