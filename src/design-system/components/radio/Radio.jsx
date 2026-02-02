import { useEffect, useMemo, useState } from 'react'
import primitiveColors from '../../tokens/primitives/colors.json'
import semanticLight from '../../tokens/semantic/colors.light.json'
import semanticDark from '../../tokens/semantic/colors.dark.json'
import { useTheme } from '../../theme/ThemeContext.jsx'

const STATE_ALIASES = {
  Enabled: 'enabled',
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

export default function Radio({
  selected,
  defaultSelected = false,
  onChange,
  state = 'enabled',
  size = 24,
  enableInteraction = true,
  ariaLabel = 'Radio',
}) {
  const theme = useTheme()
  const themeTokens = theme === 'dark' ? semanticDark : semanticLight
  const normalizedState = STATE_ALIASES[state] || state
  const isDisabled = normalizedState === 'disabled'
  const isControlled = selected !== undefined && selected !== null
  const [internalSelected, setInternalSelected] = useState(defaultSelected)
  const isSelected = isControlled ? selected : internalSelected

  useEffect(() => {
    if (!isControlled) {
      setInternalSelected(defaultSelected)
    }
  }, [defaultSelected, isControlled])

  const tokenSet = useMemo(() => {
    if (isDisabled) {
      return {
        selected: 'radio/disabled/selected',
        unselected: 'radio/disabled/unselected',
      }
    }
    return {
      selected: 'radio/active/selected',
      unselected: 'radio/active/unselected',
    }
  }, [isDisabled])

  const borderColor = getSemanticToken(
    themeTokens,
    isSelected ? tokenSet.selected : tokenSet.unselected,
  )
  const dotColor = getSemanticToken(themeTokens, tokenSet.selected)
  const indicatorSize = Math.max(0, size - 4)
  const dotSize = Math.round(indicatorSize * 0.5)

  return (
    <button
      aria-checked={Boolean(isSelected)}
      aria-disabled={isDisabled || !enableInteraction}
      aria-label={ariaLabel}
      onClick={() => {
        if (!enableInteraction || isDisabled || isSelected) {
          return
        }
        if (!isControlled) {
          setInternalSelected(true)
        }
        if (onChange) {
          onChange(true)
        }
      }}
      role="radio"
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        border: 'none',
        padding: 0,
        cursor: enableInteraction && !isDisabled ? 'pointer' : 'default',
      }}
      type="button"
    >
      <span
        style={{
          width: indicatorSize,
          height: indicatorSize,
          borderRadius: 999,
          border: `2px solid ${borderColor}`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
        }}
      >
        {isSelected && (
          <span
            style={{
              width: dotSize,
              height: dotSize,
              borderRadius: 999,
              backgroundColor: dotColor,
              display: 'inline-block',
            }}
          />
        )}
      </span>
    </button>
  )
}
