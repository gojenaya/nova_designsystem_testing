import { useState } from 'react'
import primitiveColors from '../../tokens/primitives/colors.json'
import semanticLight from '../../tokens/semantic/colors.light.json'
import semanticDark from '../../tokens/semantic/colors.dark.json'
import { useTheme } from '../../theme/ThemeContext.jsx'

const STATE_ALIASES = {
  Default: 'default',
  Pressed: 'pressed',
  Error: 'error',
  Disabled: 'disabled',
}

function resolvePrimitiveReference(reference) {
  if (typeof reference !== 'string' || !reference.startsWith('primitives.')) {
    return reference
  }

  const path = reference.replace('primitives.', '').split('.')
  let current = primitiveColors

  for (const key of path) {
    if (!current || typeof current !== 'object') {
      return reference
    }
    current = current[key]
  }

  return current ?? reference
}

function getSemanticToken(themeTokens, token) {
  const reference = themeTokens[token]
  return resolvePrimitiveReference(reference)
}

function getMenuItemColors(themeTokens, state, pressedActive) {
  if (state === 'disabled') {
    return {
      background: getSemanticToken(themeTokens, 'button/secondary/bg-disabled'),
      text: getSemanticToken(themeTokens, 'text icon/neutral/disabled'),
    }
  }

  if (pressedActive) {
    return {
      background: getSemanticToken(themeTokens, 'background/neutral/secondary'),
      text:
        state === 'error'
          ? getSemanticToken(themeTokens, 'text icon/functional/danger')
          : getSemanticToken(themeTokens, 'text icon/neutral/primary'),
    }
  }

  if (state === 'error') {
    return {
      background: 'transparent',
      text: getSemanticToken(themeTokens, 'text icon/functional/danger'),
    }
  }

  return {
    background: 'transparent',
    text: getSemanticToken(themeTokens, 'text icon/neutral/primary'),
  }
}

function DotsIcon({ color }) {
  return (
    <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="4"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      <circle cx="9" cy="12" r="1" fill={color} />
      <circle cx="12" cy="12" r="1" fill={color} />
      <circle cx="15" cy="12" r="1" fill={color} />
    </svg>
  )
}

export default function MenuItem({
  labelText = 'Label',
  showTrailingIcon = true,
  trailingIcon = null,
  count = '',
  state = 'default',
  pressed = false,
  enableInteraction = true,
  ...rest
}) {
  const [isPressed, setIsPressed] = useState(false)
  const theme = useTheme()
  const themeTokens = theme === 'dark' ? semanticDark : semanticLight
  const normalizedState = STATE_ALIASES[state] || state
  const allowPress = enableInteraction && normalizedState !== 'disabled'
  const pressedActive =
    allowPress &&
    (normalizedState === 'default' || normalizedState === 'error') &&
    (pressed || isPressed)
  const colors = getMenuItemColors(themeTokens, normalizedState, pressedActive)
  const resolvedTrailing =
    trailingIcon || <DotsIcon color={colors.text} />
  const hasCount = count !== undefined && count !== null && String(count).length > 0

  return (
    <div
      onMouseDown={() => {
        if (allowPress) {
          setIsPressed(true)
        }
      }}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onKeyDown={(event) => {
        if (allowPress && (event.key === 'Enter' || event.key === ' ')) {
          setIsPressed(true)
        }
      }}
      onKeyUp={() => setIsPressed(false)}
      role="button"
      tabIndex={0}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        borderRadius: 16,
        backgroundColor: colors.background,
        cursor: normalizedState === 'disabled' ? 'not-allowed' : 'pointer',
      }}
      {...rest}
    >
      <span
        style={{
          flex: 1,
          fontSize: 16,
          fontWeight: 600,
          lineHeight: 1,
          color: colors.text,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {labelText}
      </span>
      {hasCount ? (
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            lineHeight: 1,
            color: colors.text,
          }}
        >
          {count}
        </span>
      ) : null}
      {showTrailingIcon ? (
        <span
          aria-hidden="true"
          style={{
            width: 24,
            height: 24,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: colors.text,
          }}
        >
          {resolvedTrailing}
        </span>
      ) : null}
    </div>
  )
}
