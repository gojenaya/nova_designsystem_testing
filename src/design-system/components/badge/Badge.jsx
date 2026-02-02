import primitiveColors from '../../tokens/primitives/colors.json'
import semanticLight from '../../tokens/semantic/colors.light.json'
import semanticDark from '../../tokens/semantic/colors.dark.json'
import { useTheme } from '../../theme/ThemeContext.jsx'

const SIZE_ALIASES = {
  Small: 'small',
  Large: 'large',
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

export default function Badge({
  labelText = '1',
  showStroke = false,
  size = 'small',
  ...rest
}) {
  const theme = useTheme()
  const themeTokens = theme === 'dark' ? semanticDark : semanticLight
  const normalizedSize = SIZE_ALIASES[size] || size
  const isLarge = normalizedSize === 'large'

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: isLarge ? 18 : 8,
        minHeight: isLarge ? 18 : 8,
        padding: isLarge ? '2px 4px' : 0,
        borderRadius: 999,
        backgroundColor: getSemanticToken(themeTokens, 'badge/bg/default'),
        color: getSemanticToken(themeTokens, 'badge/text-on/default'),
        fontSize: isLarge ? 12 : 0,
        fontWeight: 500,
        lineHeight: 1,
        border: showStroke ? `2px solid ${getSemanticToken(themeTokens, 'background/neutral/primary')}` : 'none',
        boxSizing: 'border-box',
      }}
      {...rest}
    >
      {isLarge ? labelText : null}
    </span>
  )
}
