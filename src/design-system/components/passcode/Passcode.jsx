import { useEffect, useRef, useState } from 'react'
import primitiveColors from '../../tokens/primitives/colors.json'
import semanticLight from '../../tokens/semantic/colors.light.json'
import semanticDark from '../../tokens/semantic/colors.dark.json'
import { useTheme } from '../../theme/ThemeContext.jsx'

const STATE_ALIASES = {
  Enabled: 'enabled',
  Error: 'error',
  Disabled: 'disabled',
}

const TYPING_ALIASES = {
  'To type': 'to-type',
  Typing: 'typing',
  Typed: 'typed',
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

function getPasscodeColors(themeTokens, state) {
  if (state === 'error') {
    return {
      idle: getSemanticToken(themeTokens, 'Input/error/bg'),
      active: getSemanticToken(themeTokens, 'text icon/functional/danger'),
    }
  }

  if (state === 'disabled') {
    return {
      idle: getSemanticToken(themeTokens, 'background/neutral/disabled'),
      active: getSemanticToken(themeTokens, 'text icon/neutral/disabled'),
    }
  }

  return {
    idle: getSemanticToken(themeTokens, 'background/neutral/tertiary'),
    active: getSemanticToken(themeTokens, 'text icon/functional/link'),
  }
}

export default function Passcode({
  length = 6,
  value,
  defaultValue = '',
  onChange,
  state = 'enabled',
  typingState = 'to-type',
  enableInteraction = true,
}) {
  const theme = useTheme()
  const themeTokens = theme === 'dark' ? semanticDark : semanticLight
  const normalizedState = STATE_ALIASES[state] || state
  const normalizedTyping = TYPING_ALIASES[typingState] || typingState
  const isDisabled = normalizedState === 'disabled'
  const isControlled = value !== undefined && value !== null
  const [internalValue, setInternalValue] = useState(defaultValue)
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef(null)
  const digitsValue = (isControlled ? value : internalValue) || ''
  const sanitizedValue = String(digitsValue).replace(/\D/g, '').slice(0, length)
  const colors = getPasscodeColors(themeTokens, normalizedState)
  const activeColor = colors.active
  const idleColor = colors.idle

  useEffect(() => {
    if (!isControlled) {
      setInternalValue(sanitizedValue)
    }
  }, [sanitizedValue, isControlled])

  const handleChange = (nextValue) => {
    if (!enableInteraction || isDisabled) {
      return
    }
    const next = String(nextValue).replace(/\D/g, '').slice(0, length)
    if (!isControlled) {
      setInternalValue(next)
    }
    if (onChange) {
      onChange(next)
    }
  }

  const showActive = enableInteraction && isFocused
  const renderActiveDots = normalizedTyping !== 'to-type' || showActive

  return (
    <div
      onClick={() => {
        if (!enableInteraction || isDisabled) {
          return
        }
        if (inputRef.current) {
          inputRef.current.focus()
        }
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
      }}
    >
      {Array.from({ length }).map((_, index) => {
        const isFilled = renderActiveDots && index < sanitizedValue.length
        return (
          <span
            key={`passcode-dot-${index}`}
            style={{
              width: 16,
              height: 16,
              borderRadius: 999,
              backgroundColor: isFilled ? activeColor : idleColor,
              display: 'inline-block',
            }}
          />
        )
      })}
      <input
        ref={inputRef}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]*"
        type="text"
        value={sanitizedValue}
        onChange={(event) => handleChange(event.target.value)}
        onFocus={() => {
          if (!enableInteraction || isDisabled) {
            return
          }
          setIsFocused(true)
        }}
        onBlur={() => setIsFocused(false)}
        style={{
          position: 'absolute',
          opacity: 0,
          pointerEvents: 'none',
        }}
        aria-label="Passcode"
        disabled={isDisabled}
      />
    </div>
  )
}
