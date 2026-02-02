import primitiveColors from '../../tokens/primitives/colors.json'
import semanticLight from '../../tokens/semantic/colors.light.json'
import semanticDark from '../../tokens/semantic/colors.dark.json'
import { useTheme } from '../../theme/ThemeContext.jsx'
import MenuItem from './MenuItem.jsx'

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

export default function Menu({
  items = [],
  count,
  itemProps = {},
  style: customStyle = {},
  ...rest
}) {
  const theme = useTheme()
  const themeTokens = theme === 'dark' ? semanticDark : semanticLight
  const background = getSemanticToken(themeTokens, 'background/neutral/action sheet')
  const divider = getSemanticToken(themeTokens, 'background/neutral/secondary')
  const shadowColor = theme === 'dark' ? 'rgba(5, 5, 5, 0.4)' : 'rgba(157, 173, 197, 0.5)'
  const resolvedCount = count === undefined || count === null ? items.length : Number(count)
  const normalizedCount = Number.isFinite(resolvedCount) ? resolvedCount : items.length
  const safeCount = Math.max(0, normalizedCount)
  const menuItems = items.slice(0, safeCount)
  if (menuItems.length < safeCount) {
    const placeholders = Array.from({ length: safeCount - menuItems.length }).map((_, index) => ({
      id: `menu-placeholder-${index}`,
      labelText: 'Label',
      showTrailingIcon: true,
    }))
    menuItems.push(...placeholders)
  }

  return (
    <div
      style={{
        width: 260,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: `0 8px 22px 0 ${shadowColor}`,
        backgroundColor: background,
        borderRadius: 12,
        padding: 8,
        overflow: 'hidden',
        ...customStyle,
      }}
      {...rest}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
        }}
      >
        {menuItems.map((item, index) => (
          <div key={item.id || `${item.labelText}-${index}`}>
            <MenuItem {...itemProps} {...item} />
            {index < menuItems.length - 1 ? (
              <div
                style={{
                  padding: '0 16px',
                }}
              >
                <div
                  style={{
                    height: 1,
                    width: '100%',
                    backgroundColor: divider,
                  }}
                />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
