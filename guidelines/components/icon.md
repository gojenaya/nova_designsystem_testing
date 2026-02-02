# Icon

Simple tinted icon component that reads assets from `src/assets/icons`.

## Overview

Use `Icon` to render a line or solid icon. Color comes from `colors.json`, and size is driven by the `sizes.json` tokens.

## Props

- `name`: icon name (default: `arrow_circle_right`)
- `variant`: `"line"` | `"solid"` (default: `"line"`)
- `size`: `"xxs"` | `"xs"` | `"md"` | `"lg"` | `"xl"` | `"2xl"` | `"3xl"` | `"4xl"` (default: `"xs"`)
- `color`: `"<palette>.<tone>"` (default: `"oxfordBlue.900"`)

## Tokens

- Sizes: `size-xxs`, `size-xs`, `size-md`, `size-lg`, `size-xl`, `size-2xl`, `size-3xl`, `size-4xl` in `sizes.json`
- Colors: `colors.json` (e.g., `botimBlue.900`, `oxfordBlue.600`)

## Usage

```jsx
import Icon from './Icon'

<Icon />
<Icon name="coin_swap" variant="solid" color="botimBlue.900" />
<Icon name="credit_card_edit" size="lg" color="engineeringRed.800" />
```
