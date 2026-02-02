# Menu item

AI-ready documentation for a single menu row.

## Overview

Menu items represent a single action or destination inside a menu list. Use them in menus and action sheets for quick scanning.

## Anatomy

- Container (full-width row)
- Label
- Optional trailing icon

## Configurable properties (from Figma)

| Property | Default value | Configurable values |
| --- | --- | --- |
| Label text | Label | Any short label |
| Show trailing icon | true | true, false |
| State | Default | Default, Pressed, Error, Disabled |

## Layout & constraints

- Height: content-based with 16px padding.
- Width: fills the menu container.
- Gap between label and trailing icon: 12px.
- Corner radius: 16px.
- Trailing icon size: 24x24.

## Menu container

- Background: `background/neutral/action sheet`
- Corner radius: 12px
- Padding: 8px
- Divider: `background/neutral/secondary` at 1px height
- Shadow: 0 8px 22px rgba(157, 173, 197, 0.5) (dark mode uses a darker shadow)

## Design tokens

- Default text: `text icon/neutral/primary`
- Pressed background: `background/neutral/secondary`
- Disabled background: `button/secondary/bg-disabled`
- Disabled text: `text icon/neutral/disabled`
- Error text: `text icon/functional/danger`

## Behavior

- Default: transparent background.
- Pressed: neutral secondary background.
- Disabled: uses disabled background token and muted text.
- Error: danger text color without background.

## Accessibility

- Keep labels short and descriptive.
- Ensure the row is clickable with a clear focus state.
