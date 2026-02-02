# Text field

AI-ready documentation for the text field component and its nested slots.

## Overview

Text fields collect short text input and can include labels, supporting text, prefix text, and an inline action.

## Anatomy

- Label area (label + optional)
- Text field base
- Leading icon slot
- Action button slot
- Prefix text
- Main text (hint or entered)
- Clear button (typing)
- Trailing icon slot
- Supporting text area

## Configurable properties (from Figma)

| Property | Default value | Configurable values |
| --- | --- | --- |
| Show label area | true | true, false |
| Show supporting text area | true | true, false |
| State | Enabled | Enabled, Error, Disabled |
| Typing state | To type | To type, Typing, Typed |

## Nested properties

- `labelText` and `showOptional`
- `supportingText`
- `prefixText`, `hintText`, `valueText`
- `showLeadingIcon`, `showTrailingIcon`
- `showActionButton`, `actionLabel`, `showActionTrailingIcon`
- `showClearButton`

## Layout & constraints

- Base height: 48px
- Padding: 16px horizontal, 12px vertical
- Corner radius: 24px
- Gap between items: 8px
- Label/supporting text spacing: 8px
- Content should stay within the base container (no overflow).

## Design tokens

- Enabled background: `background/neutral/secondary`
- Typing background: `background/neutral/tertiary`
- Error background: `Input/error/bg`
- Disabled background: `background/neutral/disabled`
- Text: `text icon/neutral/primary`
- Placeholder: `text icon/neutral/placeholder`
- Supporting text: `text icon/neutral/secondary` or `text icon/functional/danger`

## Behavior

- “To type” shows hint text.
- “Typing” shows caret and clear button.
- “Typed” shows entered text without caret.
- Disabled state dims label, text, and action button.

## Accessibility

- Provide a visible label or aria-label.
- Ensure error supporting text describes how to fix the issue.
