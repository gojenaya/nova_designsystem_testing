# Button group

AI-ready documentation for grouped action stacks that combine up to four buttons.

## Overview

Button groups collect related actions into a single layout so users can scan and decide quickly. The group supports up to four slots (primary, secondary 1, secondary 2, text) and each slot can be hidden.

## Anatomy

- Group container
- Primary button (optional)
- Secondary button 1 (optional)
- Secondary button 2 (optional)
- Text button (optional)

## Configurable properties (from Figma)

| Property | Default value | Configurable values |
| --- | --- | --- |
| Layout | Vertical | Vertical, Horizontal, Horizontal Fill |
| Show primary button | true | true, false |
| Show secondary button 1 | true | true, false |
| Show secondary button 2 | true | true, false |
| Show text button | true | true, false |

## Layout & constraints

- Vertical: full-width stack with 16px spacing between buttons.
- Horizontal: inline row with 12px spacing and centered alignment.
- Horizontal fill: inline row where action buttons expand to fill available width.
- Container padding: 20px horizontal, 8px vertical.
- Text button wrapper (vertical): 20px horizontal, 12px vertical, 32px radius.

## Usage guidelines

- Use vertical groups for decision flows that require attention or multiple confirmations.
- Use horizontal groups for compact toolbars or adjacent actions.
- Hide secondary buttons when they are not relevant to reduce cognitive load.
- Keep labels consistent across the group (sentence case, 1–3 words).

## Behavior

- Each button uses its own state rules (default, pressed, disabled, loading).
- Disabled buttons use 20% opacity of their default colors.
- Text button inherits the text-button styling (no background, no padding).

## Accessibility

- Ensure each button has a unique accessible label.
- Preserve keyboard focus order from top-to-bottom or left-to-right.

## Content guidelines

- Use action verbs: “Continue”, “Save”, “Confirm”.
- Avoid mixing unrelated actions in one group.
