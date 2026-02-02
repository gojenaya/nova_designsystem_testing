# Color Foundations

This foundation captures the *primitive* color palette from Figma. These values
are raw brand colors that will later map to semantic tokens (e.g. text, surface,
border, interactive). Keep primitives stable; only semantic tokens should change
when UI meaning or usage evolves.

## Source of truth

Primitives live in `src/design-system/tokens/primitives/colors.json`.
Semantic tokens live in:

- `src/design-system/tokens/semantic/colors.light.json`
- `src/design-system/tokens/semantic/colors.dark.json`

### How we use primitives

1. **Define primitives once** (this file) from Figma variables.
2. **Create semantic tokens** by mapping primitives to use-cases:
   - `color.text.primary`
   - `color.surface.neutral`
   - `color.border.subtle`
   - `color.interactive.primary`
3. **Component styles** consume semantic tokens only.

### Light and dark mode setup

- **Light mode** values are stored in `colors.light.json`.
- **Dark mode** values are stored in `colors.dark.json`.
- At runtime, we expose semantic tokens as CSS variables on `:root` (light) and
  override them on `[data-theme="dark"]`. Components read the variables instead
  of hardcoded hex values.

### Why this structure

- Aligns designers and devs on the same palette.
- Allows refactoring meaning without changing brand palette.
- Supports themes by remapping semantics, not primitives.

## Notes

- Opacity values are stored as hex with alpha (e.g. `#0505051a` for 10%).
- Figma variable names were normalized to camelCase keys for JSON.
