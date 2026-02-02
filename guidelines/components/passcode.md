# Passcode

AI-ready documentation for passcode dots.

## Overview

Passcode fields display masked digits as dots while a user types a numeric code.

## Configurable properties (from Figma)

| Property | Default value | Configurable values |
| --- | --- | --- |
| State | Enabled | Enabled, Error, Disabled |
| Typing state | To type | To type, Typing, Typed |

## Layout & constraints

- Dot size: 16px
- Gap between dots: 24px
- Default length: 6 digits

## Design tokens

- Enabled idle: `background/neutral/tertiary`
- Enabled active: `text icon/functional/link`
- Error idle: `Input/error/bg`
- Error active: `text icon/functional/danger`
- Disabled idle: `background/neutral/disabled`
- Disabled active: `text icon/neutral/disabled`

## Behavior

- Clicking focuses the hidden input and enables typing.
- Dots fill as digits are entered.

