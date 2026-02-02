# Overview: Icons

Nova uses a custom icon set. Icons are available as SVG files in `src/assets/icons/`.

## Icon Styles
- **Line**: Outline icons.
- **Solid**: Filled icons.

## Usage
Use the `Icon` component to render icons.
Example:
```jsx
import { Icon } from './design-system/components/icon/Icon';

<Icon name="search" style="line" />
```

Before using an icon, verify its existence in `src/assets/icons/`.
