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

function getDigitFieldColors(themeTokens, state) {
  if (state === 'error') {
    return {
      background: getSemanticToken(themeTokens, 'Input/error/bg'),
      text: getSemanticToken(themeTokens, 'text icon/functional/danger'),
    }
  }

  if (state === 'disabled') {
    return {
      background: getSemanticToken(themeTokens, 'background/neutral/disabled'),
      text: getSemanticToken(themeTokens, 'text icon/neutral/disabled'),
    }
  }

  return {
    background: getSemanticToken(themeTokens, 'background/neutral/secondary'),
    text: getSemanticToken(themeTokens, 'text icon/functional/link'),
  }
}

export default function DigitField({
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
  const inputRef = useRef(null)
  const digitsValue = (isControlled ? value : internalValue) || ''
  const sanitizedValue = String(digitsValue).replace(/\D/g, '').slice(0, length)
  const digits = Array.from({ length }, (_, index) => sanitizedValue[index] || '')
  const [isFocused, setIsFocused] = useState(false)
  const typingActive =
    enableInteraction && isFocused && !isDisabled
      ? 'typing'
      : normalizedTyping
  const showCaret = typingActive === 'typing' && sanitizedValue.length < length
  const caretIndex = Math.min(sanitizedValue.length, length - 1)
  const colors = getDigitFieldColors(themeTokens, normalizedState)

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
        gap: 8,
        width: 352,
        position: 'relative',
      }}
    >
      {digits.map((digit, index) => (
        <div
          key={`digit-${index}`}
          style={{
            width: 52,
            height: 64,
            borderRadius: 24,
            backgroundColor: colors.background,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 8,
            position: 'relative',
            overflow: 'hidden',
            color: colors.text,
            fontFamily: '"Space Grotesk", "Inter", system-ui, sans-serif',
            fontWeight: 700,
            fontSize: 32,
            lineHeight: 1,
          }}
        >
          {digit}
          {showCaret && index === caretIndex ? (
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: 14,
                width: 10,
                height: 2,
                borderRadius: 2,
                backgroundColor: colors.text,
              }}
            />
          ) : null}
        </div>
      ))}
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
          inset: 0,
          opacity: 0,
          pointerEvents: 'none',
        }}
        aria-label="Digit field"
        disabled={isDisabled}
      />
    </div>
  )
}
