# Shape and motion

Keep these scales tiny. Extra steps create visual noise.

## Radius

| Token | Typical |
|---|---|
| `--radius-none` | 0 |
| `--radius-sm` | controls, chips |
| `--radius-md` | cards, inputs |
| `--radius-lg` | panels, hero media |
| `--radius-full` | pills, avatars |

`--radius-md` is the default. Components do not pick a unique corner radius.

## Shadow

| Token | Use |
|---|---|
| `--shadow-none` | flat |
| `--shadow-sm` | rest |
| `--shadow-md` | raised / hover |
| `--shadow-lg` | overlays |

No per-card box-shadow recipes.

## Motion

| Token | Use |
|---|---|
| `--duration-fast` | hover, focus |
| `--duration-normal` | panels |
| `--ease-standard` | default curve |

Honor `prefers-reduced-motion`: durations go to `0` or near-`0` in that scope.

## Do / don't

```css
/* don't */
.card { border-radius: 14px; box-shadow: 0 12px 40px rgba(12, 8, 4, 0.18); }

/* do */
.card { border-radius: var(--radius-md); box-shadow: var(--shadow-sm); }
```
