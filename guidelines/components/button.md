# Button

AI-ready documentation for the standard button and FAB icon variant. Other variants (text, icon-only non-FAB) are intentionally excluded for now.

## Overview

Buttons trigger immediate actions in a flow. Use the normal button for primary or secondary actions that move a user forward.

## Anatomy

- Container
- Label
- Optional leading icon
- Optional trailing icon
- FAB icon (single icon only)

## Configurable properties (from Figma)

| Property | Default value | Configurable values |
| --- | --- | --- |
| Variant | Default | Default, FAB |
| Size | Large | Small, Large |
| Type | Primary | Primary, Secondary, Primary danger, Secondary danger |
| Label text | Button | Any Unicode character |
| Show leading icon | true | true, false |
| Leading icon | arrow_narrow_right | any icon |
| Show trailing icon | true | true, false |
| Trailing icon | arrow_narrow_right | any icon |
| FAB icon | - | any icon |

## Layout & constraints (normal button)

- Width: hug content (grows with label and icons).
- Height: fixed by size token (Large = 56px, Small = 40px).
- Padding: Large = 20px/16px, Small = 16px/8px.
- Gap between items: `spacing-margin/xxs` (4px).
- Corner radius: `corner-radius/xl` (32px).
- Icon size: 24x24.

## Layout & constraints (FAB icon)

- Width/height: fixed square based on size token (Large = 56px, Small = 40px).
- Padding: none (icon is centered).
- Corner radius: 999 (fully rounded / circular).
- Icon size: 24x24.

## Design tokens (normal button, Primary / Default)

- Background: `button/primary/bg-default` (#011FE5).
- Text on background: `button/primary/text-on` (white).
- Typography: `Inter/Semi Bold`, size `font/fontSize/base` (16px), line-height 100%, letter-spacing 0.

## Usage guidelines

- Use Primary for the main action in a view or section.
- Use Secondary for supporting actions of lower emphasis.
- Use danger types only for destructive or irreversible actions.
- Keep label concise (1–3 words). Avoid wrapping where possible.

## Behavior (normal button)

- Default state is used for idle.
- Pressed and disabled states must follow the design system tokens for the selected Type.
- Loading state replaces label with a spinner (do not mix icons and spinner).

## Accessibility

- Must be keyboard focusable and trigger on Enter/Space.
- Provide an accessible name that matches the visible label.
- Ensure text-on contrast meets WCAG for the chosen background token.

## Content guidelines

- Use verb-first labels (e.g., “Confirm”, “Continue”, “Save”).
- Avoid punctuation in button labels.
- Use sentence case; do not use ALL CAPS.
