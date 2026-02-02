import { cloneElement, isValidElement, useState } from 'react'
import primitiveColors from '../../tokens/primitives/colors.json'
import semanticLight from '../../tokens/semantic/colors.light.json'
import semanticDark from '../../tokens/semantic/colors.dark.json'
import { useTheme } from '../../theme/ThemeContext.jsx'

const BUTTON_TYPES = {
  primary: 'button/primary',
  secondary: 'button/secondary',
  'primary-danger': 'button/danger primary',
  'secondary-danger': 'button/danger secondary',
}

const SIZE_STYLES = {
  small: {
    height: 40,
    fontSize: 14,
    paddingX: 16,
    paddingY: 8,
  },
  large: {
    height: 56,
    fontSize: 16,
    paddingX: 20,
    paddingY: 16,
  },
}

const SIZE_ALIASES = {
  Small: 'small',

  Large: 'large',
}

const TYPE_ALIASES = {
  Primary: 'primary',
  Secondary: 'secondary',
  Tertiary: 'tertiary',
  'Primary danger': 'primary-danger',
  'Secondary danger': 'secondary-danger',
}

const STATE_ALIASES = {
  Default: 'default',
  Pressed: 'pressed',
  Disabled: 'disabled',
  Disable: 'disabled',
}

const ICON_BUTTON_SIZES = {
  small: { size: 40, padding: 10, icon: 20 },
  large: { size: 56, padding: 16, icon: 24 },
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

function getButtonColors({ themeTokens, type, state, variant }) {
  if (variant === 'text') {
    const textTokens = {
      primary: 'text icon/functional/link',
      secondary: 'text icon/neutral/primary',
      'primary-danger': 'text icon/functional/danger',
    }
    return {
      background: 'transparent',
      text: getSemanticToken(themeTokens, textTokens[type] || textTokens.primary),
    }
  }

  if (variant === 'icon') {
    const isPrimary = type === 'primary'
    const isSecondary = type === 'secondary'
    const isPressed = state === 'pressed'
    const backgroundToken = isPrimary
      ? isPressed
        ? 'button/primary/bg-pressed'
        : 'button/primary/bg-default'
      : isPressed
        ? 'background/neutral/tertiary'
        : isSecondary
          ? 'background/neutral/secondary'
          : 'background/neutral/primary'
    const iconToken = isPrimary ? 'button/primary/text-on' : 'text icon/neutral/primary'
    return {
      background: getSemanticToken(themeTokens, backgroundToken),
      text: getSemanticToken(themeTokens, iconToken),
    }
  }

  const typeKey = BUTTON_TYPES[type] || BUTTON_TYPES.primary
  const backgroundToken =
    state === 'pressed' ? `${typeKey}/bg-pressed` : `${typeKey}/bg-default`

  return {
    background: getSemanticToken(themeTokens, backgroundToken),
    text: getSemanticToken(themeTokens, `${typeKey}/text-on`),
  }
}

function DotsLoader({ color }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
      }}
    >
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: color,
            opacity: 0.6 + index * 0.2,
          }}
        />
      ))}
    </span>
  )
}

export default function Button({
  label = 'Button',
  labelText,
  variant = 'default',
  size = 'large',
  type = 'primary',
  state = 'default',
  loading = false,
  showLeadingIcon = true,
  showTrailingIcon = true,
  leadingIcon = null,
  trailingIcon = null,
  icon = null,
  fullWidth = false,
  style: customStyle = {},
  disabled = false,
  onClick,
  ...rest
}) {
  const [isPressed, setIsPressed] = useState(false)
  const theme = useTheme()
  const themeTokens = theme === 'dark' ? semanticDark : semanticLight
  const normalizedSize = SIZE_ALIASES[size] || size
  const normalizedType = TYPE_ALIASES[type] || type
  const normalizedState = STATE_ALIASES[state] || state
  const buttonSize = SIZE_STYLES[normalizedSize] || SIZE_STYLES.large
  const iconButtonSize = ICON_BUTTON_SIZES[normalizedSize] || ICON_BUTTON_SIZES.small
  const resolvedState = disabled ? 'disabled' : normalizedState
  const allowPress = resolvedState === 'default' && !loading
  const interactiveState = allowPress && isPressed ? 'pressed' : resolvedState
  const colors = getButtonColors({
    themeTokens,
    type: normalizedType,
    state: interactiveState,
    variant,
  })
  const isDisabled = resolvedState === 'disabled' || loading
  const pressedScale = interactiveState === 'pressed' ? 0.97 : 1
  const isFab = variant === 'fab'
  const isIcon = variant === 'icon'
  const isText = variant === 'text'
  const allowFullWidth = fullWidth && !isFab && !isIcon
  const fontSize =
    interactiveState === 'pressed'
      ? Number((buttonSize.fontSize * pressedScale).toFixed(2))
      : buttonSize.fontSize
  const resolvedLabel = labelText ?? label
  const resolvedIcon = icon ?? leadingIcon
  const iconSize = Number((iconButtonSize.icon * pressedScale).toFixed(2))
  const iconProps = {
    size: 20,
    color: 'currentColor',
  }
  const iconContent =
    (isIcon || isFab) && resolvedIcon && isValidElement(resolvedIcon)
      ? cloneElement(resolvedIcon, {
          size: resolvedIcon.props.size ?? (isIcon ? iconSize : 24),
          color: resolvedIcon.props.color ?? 'currentColor',
        })
      : resolvedIcon

  return (
    <button
      type="button"
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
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
      style={{
        minHeight: isIcon
          ? Number((iconButtonSize.size * pressedScale).toFixed(2))
          : buttonSize.height,
        minWidth: isIcon
          ? Number((iconButtonSize.size * pressedScale).toFixed(2))
          : undefined,
        height: isIcon
          ? Number((iconButtonSize.size * pressedScale).toFixed(2))
          : undefined,
        width: isIcon
          ? Number((iconButtonSize.size * pressedScale).toFixed(2))
          : allowFullWidth
            ? '100%'
            : undefined,
        padding: isText
          ? 0
          : isIcon
            ? `${(iconButtonSize.padding * pressedScale).toFixed(2)}px`
            : `${(buttonSize.paddingY * pressedScale).toFixed(2)}px ${(
                buttonSize.paddingX * pressedScale
              ).toFixed(2)}px`,
        borderRadius: isIcon
          ? Number((iconButtonSize.size * pressedScale).toFixed(2))
          : Number((32 * pressedScale).toFixed(2)),
        backgroundColor: isText ? 'transparent' : colors.background,
        color: colors.text,
        fontSize,
        fontWeight: 600,
        lineHeight: 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        border: 'none',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.2 : 1,
        alignSelf: isFab || isIcon ? 'flex-start' : allowFullWidth ? 'stretch' : undefined,
        ...customStyle,
      }}
      {...rest}
    >
      {loading ? (
        <DotsLoader color={colors.text} />
      ) : (
        <>
          {isFab || isIcon ? (
            resolvedIcon ? (
              <span
                aria-hidden="true"
                style={{
                  width: isIcon ? iconSize : 24,
                  height: isIcon ? iconSize : 24,
                  display: 'inline-flex',
                }}
              >
                {iconContent}
              </span>
            ) : null
          ) : (
            <>
              {showLeadingIcon && leadingIcon ? (
                <span
                  aria-hidden="true"
                  style={{ width: 20, height: 20, display: 'inline-flex' }}
                >
                  {isValidElement(leadingIcon) ? cloneElement(leadingIcon, iconProps) : leadingIcon}
                </span>
              ) : null}
              <span>{resolvedLabel}</span>
              {showTrailingIcon && trailingIcon ? (
                <span
                  aria-hidden="true"
                  style={{ width: 20, height: 20, display: 'inline-flex' }}
                >
                  {isValidElement(trailingIcon) ? cloneElement(trailingIcon, iconProps) : trailingIcon}
                </span>
              ) : null}
            </>
          )}
        </>
      )}
    </button>
  )
}