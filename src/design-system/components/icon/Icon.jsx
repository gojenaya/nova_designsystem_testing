import primitiveColors from '../../tokens/primitives/colors.json'
import semanticLight from '../../tokens/semantic/colors.light.json'
import semanticDark from '../../tokens/semantic/colors.dark.json'
import sizeTokens from '../../tokens/primitives/sizes.json'
import { useTheme } from '../../theme/ThemeContext.jsx'

import arrowCircleRightLine from '../../../assets/icons/line/arrow_circle_right.svg?raw'
import chevronRightLine from '../../../assets/icons/line/chevron_right_ltr.svg?raw'
import coinSwapLine from '../../../assets/icons/line/coin_swap.svg?raw'
import creditCardEditLine from '../../../assets/icons/line/credit_card_edit.svg?raw'
import devLine from '../../../assets/icons/line/dev.svg?raw'
import expand01Line from '../../../assets/icons/line/expand_01.svg?raw'
import expand02Line from '../../../assets/icons/line/expand_02.svg?raw'
import home05Line from '../../../assets/icons/line/home_05.svg?raw'
import infinityLine from '../../../assets/icons/line/infinity.svg?raw'
import moon01Line from '../../../assets/icons/line/moon_01.svg?raw'
import paintLine from '../../../assets/icons/line/paint.svg?raw'
import plusCircleLine from '../../../assets/icons/line/plus_circle.svg?raw'
import safeLine from '../../../assets/icons/line/safe_01.svg?raw'
import searchLine from '../../../assets/icons/line/search.svg?raw'
import shieldStarLine from '../../../assets/icons/line/shield_star.svg?raw'
import sunLine from '../../../assets/icons/line/sun.svg?raw'

import arrowCircleRightSolid from '../../../assets/icons/solid/arrow_circle_right.svg?raw'
import coinSwapSolid from '../../../assets/icons/solid/coin_swap.svg?raw'
import creditCardEditSolid from '../../../assets/icons/solid/credit_card_edit.svg?raw'
import safeSolid from '../../../assets/icons/solid/safe_01.svg?raw'

const ICON_SET = {
  line: {
    arrow_circle_right: arrowCircleRightLine,
    chevron_right_ltr: chevronRightLine,
    coin_swap: coinSwapLine,
    credit_card_edit: creditCardEditLine,
    dev: devLine,
    expand_01: expand01Line,
    expand_02: expand02Line,
    home_05: home05Line,
    infinity: infinityLine,
    moon_01: moon01Line,
    paint: paintLine,
    plus_circle: plusCircleLine,
    safe_01: safeLine,
    search: searchLine,
    shield_star: shieldStarLine,
    sun: sunLine,
  },
  solid: {
    arrow_circle_right: arrowCircleRightSolid,
    coin_swap: coinSwapSolid,
    credit_card_edit: creditCardEditSolid,
    safe_01: safeSolid,
  },
}

const SIZE_MAP = {
  xxs: sizeTokens['size-xxs'],
  xs: sizeTokens['size-xs'],
  sm: sizeTokens['size-xs'],
  md: sizeTokens['size-md'],
  lg: sizeTokens['size-lg'],
  xl: sizeTokens['size-xl'],
  '2xl': sizeTokens['size-2xl'],
  '3xl': sizeTokens['size-3xl'],
  '4xl': sizeTokens['size-4xl'],
}

function resolveColorToken(color, themeTokens) {
  if (!color || typeof color !== 'string') {
    return getSemanticToken(themeTokens, 'text icon/neutral/primary')
  }

  if (color === 'currentColor' || color.startsWith('#') || color.startsWith('rgb')) {
    return color
  }

  if (color.includes('/')) {
    return getSemanticToken(themeTokens, color)
  }

  return getSemanticToken(themeTokens, 'text icon/neutral/primary')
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

export default function Icon({
  name = 'chevron_right_ltr',
  variant = 'line',
  size = 'xs',
  color = 'text icon/neutral/primary',
  className,
  ...rest
}) {
  const theme = useTheme()
  const themeTokens = theme === 'dark' ? semanticDark : semanticLight
  const resolvedSize =
    typeof size === 'number' ? size : SIZE_MAP[size] || sizeTokens['size-xs']
  const resolvedColor = resolveColorToken(color, themeTokens)
  const iconSvg = ICON_SET[variant]?.[name] || ICON_SET.line.chevron_right_ltr

  const tintedSvg = iconSvg
    .replace(/<svg[^>]*>/i, (match) => {
      // Remove hardcoded width/height from svg tag, we set them on the container
      return match
        .replace(/width="[^"]*"/gi, 'width="100%"')
        .replace(/height="[^"]*"/gi, 'height="100%"')
        .replace(/fill="(?!none|transparent)[^"]*"/gi, 'fill="none"') // SVG tag should usually not have a fill
    })
    .replace(/fill="(?!none|transparent)[^"]*"/gi, 'fill="currentColor"')
    .replace(/stroke="(?!none|transparent)[^"]*"/gi, 'stroke="currentColor"')
    .replace(/style="[^"]*"/gi, '') 
    .replace(/<path(?![^>]*fill=)/gi, '<path fill="none"')
    .replace(/<rect(?![^>]*fill=)/gi, '<rect fill="none"')
    .replace(/<circle(?![^>]*fill=)/gi, '<circle fill="none"')
    .replace(/<ellipse(?![^>]*fill=)/gi, '<ellipse fill="none"')
    .replace(/<polygon(?![^>]*fill=)/gi, '<polygon fill="none"')
    .replace(/<polyline(?![^>]*fill=)/gi, '<polyline fill="none"')
    .replace(/id="[^"]*"/gi, '') 

  return (
    <span
      className={className}
      style={{
        width: resolvedSize,
        height: resolvedSize,
        color: resolvedColor,
        display: 'inline-flex',
      }}
      dangerouslySetInnerHTML={{ __html: tintedSvg }}
      {...rest}
    />
  )
}
