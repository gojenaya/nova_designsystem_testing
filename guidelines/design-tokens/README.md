# Design Tokens

Nova uses design tokens to maintain consistency across the system. Tokens are categorized into Primitives and Semantic tokens.

## Primitives
Primitive tokens are the raw values of the design system (e.g., specific hex codes, pixel values).
- **Colors**: `src/design-system/tokens/primitives/colors.json`
- **Radius**: `src/design-system/tokens/primitives/radius.json`
- **Sizes**: `src/design-system/tokens/primitives/sizes.json`
- **Spacing**: `src/design-system/tokens/primitives/spacing.json`

## Semantic Tokens
Semantic tokens describe the *intent* or *use* of a value (e.g., `background-primary`, `text-error`).
- **Colors (Light/Dark)**: `src/design-system/tokens/semantic/colors.light.json`, `src/design-system/tokens/semantic/colors.dark.json`
- **Spacing**: `src/design-system/tokens/semantic/spacing.json`

Always use semantic tokens instead of primitive tokens when building components.
