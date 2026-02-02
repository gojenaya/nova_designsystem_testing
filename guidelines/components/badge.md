# Badge

AI-ready documentation for numeric badge indicators.

## Overview

Badges surface counts or status at a glance. Use the small dot for subtle unread states and the large badge for numeric counts.

## Anatomy

- Container (pill shape)
- Label (large size only)
- Optional stroke

## Configurable properties (from Figma)

| Property | Default value | Configurable values |
| --- | --- | --- |
| Size | Small | Small, Large |
| Label text | 1 | Any character (large only) |
| Show stroke | false | true, false |

## Layout & constraints

- Small: 8px dot (no label).
- Large: minimum 18px, padding 4px horizontal / 2px vertical.
- Corner radius: 999 (pill/circle).
- Typography (large): Inter Medium, 12px, line-height 100%.

## Design tokens

- Background: `badge/bg/default`
- Text-on: `badge/text-on/default`
- Stroke: `background/neutral/primary` (2px)

## Usage guidelines

- Use small badges for presence or unread indicators.
- Use large badges for numeric counts (e.g., 1–99).
- Avoid using badges as the only source of critical information.

## Accessibility

- Provide a text alternative that includes the count or status.
- Ensure the badge meets contrast requirements against its container.
