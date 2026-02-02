import { useEffect, useState } from 'react'
import primitiveColors from './design-system/tokens/primitives/colors.json'
import spacingTokens from './design-system/tokens/primitives/spacing.json'
import radiusTokens from './design-system/tokens/primitives/radius.json'
import semanticLight from './design-system/tokens/semantic/colors.light.json'
import semanticDark from './design-system/tokens/semantic/colors.dark.json'
import semanticSpacing from './design-system/tokens/semantic/spacing.json'
import Button from './design-system/components/button/Button.jsx'
import ButtonGroup from './design-system/components/button-group/ButtonGroup.jsx'
import Badge from './design-system/components/badge/Badge.jsx'
import MenuItem from './design-system/components/menu/MenuItem.jsx'
import Menu from './design-system/components/menu/Menu.jsx'
import TextField from './design-system/components/text-field/TextField.jsx'
import DigitField from './design-system/components/digit-field/DigitField.jsx'
import Passcode from './design-system/components/passcode/Passcode.jsx'
import Radio from './design-system/components/radio/Radio.jsx'
import Icon from './design-system/components/icon/Icon.jsx'
import BrandingLogo from './design-system/components/logo/BrandingLogo.jsx'
import AppLogo from './design-system/components/logo/AppLogo.jsx'
import { ThemeProvider } from './design-system/theme/ThemeContext.jsx'
import botimMainLight from './assets/logos/botim_main_light.svg'
import botimMainDark from './assets/logos/botim_main_dark.svg'
import newUserGold from './assets/images/New user_gold.png'
import sheetImg from './assets/images/Sheet.png'
import sheet1Img from './assets/images/Sheet-1.png'

const components = [
  'Action sheet',
  'Avatar',
  'Badge',
  'Bottom navigation',
  'Bottom sheet',
  'Button',
  'Text button',
  'Icon button',
  'FAB',
  'Button group',
  'Card',
  'Checkbox',
  'Chips',
  'Confirm sheet',
  'Date picker',
  'Date wheel',
  'Digit field',
  'Icon',
  'Inline notification',
  'Text field',
  'List',
  'List item',
  'Loading indicator',
  'Menu',
  'Menu item',
  'Passcode',
  'Radio',
  'Tabs',
  'Toast',
  'Toggle',
  'Top navigation',
]

const colorSections = [
  {
    id: 'core-colors',
    title: 'Core colors',
    description:
      'Primary brand colors used for emphasis, key actions, and product identity.',
    palettes: [{ name: 'Botim Blue', tokens: primitiveColors.botimBlue }],
  },
  {
    id: 'secondary-colors',
    title: 'Secondary colors',
    description:
      'Supporting brand colors used for accents, illustrations, and highlights.',
    palettes: [{ name: 'Non Photo Blue', tokens: primitiveColors.nonPhotoBlue }],
  },
  {
    id: 'neutrals',
    title: 'Neutrals',
    description:
      'Neutral ramps used for text, surfaces, and overall UI structure.',
    palettes: [
      { name: 'Oxford Blue', tokens: primitiveColors.oxfordBlue },
      { name: 'Gray', tokens: primitiveColors.gray },
    ],
  },
  {
    id: 'status-colors',
    title: 'Status colors',
    description: 'Feedback colors for success, warning, and error feedback.',
    palettes: [
      { name: 'Pigment Green', tokens: primitiveColors.pigmentGreen },
      { name: 'Goldenrod', tokens: primitiveColors.goldenrod },
      { name: 'Engineering Red', tokens: primitiveColors.engineeringRed },
    ],
  },
  {
    id: 'backgrounds',
    title: 'Backgrounds',
    description: 'Surface colors used to define sections and scaffolding.',
    palettes: [
      {
        name: 'Neutral Secondary',
        tokens: { secondary: primitiveColors.background.neutral.secondary },
      },
    ],
  },
  {
    id: 'opacity',
    title: 'Opacity',
    description: 'Alpha ramps for overlays, borders, and subtle fills.',
    palettes: [
      { name: 'Black', tokens: primitiveColors.opacity.black },
      { name: 'Grey', tokens: primitiveColors.opacity.grey },
      { name: 'White', tokens: primitiveColors.opacity.white },
      { name: 'Pure White', tokens: primitiveColors.opacity.pureWhite },
    ],
  },
]

function sortTokenEntries(a, b) {
  const [aKey] = a
  const [bKey] = b
  const aNumber = Number(aKey)
  const bNumber = Number(bKey)
  const bothNumeric = Number.isFinite(aNumber) && Number.isFinite(bNumber)

  if (bothNumeric) {
    return aNumber - bNumber
  }

  return aKey.localeCompare(bKey)
}

function sortByValue(a, b) {
  return Number(a[1]) - Number(b[1])
}

function getRgbLabel(hex) {
  const value = hex.replace('#', '')

  if (value.length !== 6 && value.length !== 8) {
    return { label: 'RGB', value: '—' }
  }

  const r = parseInt(value.slice(0, 2), 16)
  const g = parseInt(value.slice(2, 4), 16)
  const b = parseInt(value.slice(4, 6), 16)

  if (value.length === 8) {
    const alpha = parseInt(value.slice(6, 8), 16) / 255
    return {
      label: 'RGBA',
      value: `${r} / ${g} / ${b} / ${alpha.toFixed(2)}`,
    }
  }

  return { label: 'RGB', value: `${r} / ${g} / ${b}` }
}

function resolvePrimitiveReference(reference) {
  if (typeof reference !== 'string') {
    return reference
  }

  if (!reference.startsWith('primitives.')) {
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

function resolveSpacingReference(reference) {
  if (typeof reference !== 'string') {
    return reference
  }

  if (!reference.startsWith('primitives.spacing.')) {
    return reference
  }

  const key = reference.replace('primitives.spacing.', '')
  return spacingTokens[key] ?? reference
}

function formatGroupTitle(value) {
  return value
    .split(' ')
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(' ')
}

function groupSemanticTokens(tokens) {
  return Object.entries(tokens).reduce((acc, [token, value]) => {
    const group = token.split('/')[0]
    if (!acc[group]) {
      acc[group] = []
    }
    acc[group].push({ token, value })
    return acc
  }, {})
}

function formatPx(value) {
  if (value === undefined || value === null) {
    return '—'
  }

  const number = Number(value)
  if (Number.isFinite(number)) {
    return `${number}px`
  }

  return value
}

function ColorRow({ name, hex, meta, theme }) {
  const handleCopy = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(hex)
    }
  }

  const { label, value } = getRgbLabel(hex)

  return (
    <div
      className={`flex flex-col gap-4 rounded-2xl border p-5 ${theme.surfaceClass}`}
      style={theme.surfaceStyle}
    >
      <div
        className={`h-20 w-full rounded-xl border ${theme.swatchBorder}`}
        style={{ backgroundColor: hex }}
      />
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className={`text-sm font-semibold ${theme.textPrimary}`}>
            {name}
          </div>
          <div className={`mt-2 space-y-1 text-xs ${theme.textTertiary}`}>
            <div>HEX: {hex.toUpperCase()}</div>
            <div>
              {label}: {value}
            </div>
            {meta ? <div>Ref: {meta}</div> : null}
          </div>
        </div>
        <button
          className={`rounded-full border px-3 py-1 text-xs transition ${theme.buttonClass}`}
          onClick={handleCopy}
          style={theme.buttonStyle}
          type="button"
        >
          Copy
        </button>
      </div>
    </div>
  )
}

function buildPaletteEntries(name, tokens) {
  const entries = Object.entries(tokens)
  const hasNumericKeys = entries.some(([key]) => Number.isFinite(Number(key)))

  return entries
    .sort(sortTokenEntries)
    .map(([key, value]) => ({
      label: hasNumericKeys ? `${name} ${key}` : name,
      hex: value,
    }))
}

function Palette({ name, tokens, theme }) {
  const entries = buildPaletteEntries(name, tokens)

  return (
    <div className="space-y-3">
      <div
        className={`text-sm font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
      >
        {name}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <ColorRow
            key={`${name}-${entry.label}`}
            name={entry.label}
            hex={entry.hex}
            theme={theme}
          />
        ))}
      </div>
    </div>
  )
}

function TokenCard({ name, value, example, theme }) {
  return (
    <div
      className={`flex flex-col gap-4 rounded-2xl border p-5 ${theme.surfaceClass}`}
      style={theme.surfaceStyle}
    >
      <div className={`text-sm font-semibold ${theme.textPrimary}`}>{name}</div>
      <div className={`text-xs ${theme.textTertiary}`}>{formatPx(value)}</div>
      {example}
    </div>
  )
}

function RadiusExamples({ theme, radiusValue }) {
  return (
    <div className="space-y-3 text-xs">
      <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
        Example
      </div>
      <div
        className={`rounded-2xl border p-4 ${theme.surfaceClass}`}
        style={theme.surfaceStyle}
      >
        <div className="space-y-3">
          <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
            Card Cluster
          </div>
          <div
            className={`h-24 w-full border ${theme.swatchBorder}`}
            style={{ borderRadius: `${radiusValue}px` }}
          />
          <div className={`text-xs ${theme.textTertiary}`}>
            radius-xl · {radiusValue}px
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [themeView, setThemeView] = useState(
    () => localStorage.getItem('ds-theme') || 'light',
  )
  const [activeView, setActiveView] = useState('foundation')
  const [activeFoundation, setActiveFoundation] = useState('Colors')
  const [activeComponent, setActiveComponent] = useState('Button')
  const [activeComponentTab, setActiveComponentTab] = useState('component-overview')
  const [buttonSize, setButtonSize] = useState('large')
  const [buttonType, setButtonType] = useState('primary')
  const [buttonState, setButtonState] = useState('default')
  const [buttonLoading, setButtonLoading] = useState(false)
  const [buttonLeading, setButtonLeading] = useState(true)
  const [buttonTrailing, setButtonTrailing] = useState(true)
  const [textButtonSize, setTextButtonSize] = useState('small')
  const [textButtonType, setTextButtonType] = useState('primary')
  const [textButtonState, setTextButtonState] = useState('default')
  const [textButtonLeading, setTextButtonLeading] = useState(true)
  const [textButtonTrailing, setTextButtonTrailing] = useState(true)
  const [iconButtonSize, setIconButtonSize] = useState('small')
  const [iconButtonType, setIconButtonType] = useState('primary')
  const [iconButtonState, setIconButtonState] = useState('default')
  const [iconButtonIconName, setIconButtonIconName] = useState('chevron_right_ltr')
  const [fabSize, setFabSize] = useState('large')
  const [fabType, setFabType] = useState('primary')
  const [fabState, setFabState] = useState('default')
  const [fabLoading, setFabLoading] = useState(false)
  const [fabIconName, setFabIconName] = useState('chevron_right_ltr')
  const [groupLayout, setGroupLayout] = useState('vertical')
  const [showGroupPrimary, setShowGroupPrimary] = useState(true)
  const [showGroupSecondary1, setShowGroupSecondary1] = useState(true)
  const [showGroupSecondary2, setShowGroupSecondary2] = useState(true)
  const [showGroupText, setShowGroupText] = useState(true)
  const [groupPrimaryLabel, setGroupPrimaryLabel] = useState('Button')
  const [groupPrimaryType, setGroupPrimaryType] = useState('primary')
  const [groupPrimarySize, setGroupPrimarySize] = useState('large')
  const [groupPrimaryState, setGroupPrimaryState] = useState('default')
  const [groupPrimaryLeading, setGroupPrimaryLeading] = useState(true)
  const [groupPrimaryTrailing, setGroupPrimaryTrailing] = useState(true)
  const [groupPrimaryWidth, setGroupPrimaryWidth] = useState(220)
  const [groupSecondary1Label, setGroupSecondary1Label] = useState('Button')
  const [groupSecondary1Type, setGroupSecondary1Type] = useState('secondary')
  const [groupSecondary1Size, setGroupSecondary1Size] = useState('large')
  const [groupSecondary1State, setGroupSecondary1State] = useState('default')
  const [groupSecondary1Leading, setGroupSecondary1Leading] = useState(true)
  const [groupSecondary1Trailing, setGroupSecondary1Trailing] = useState(true)
  const [groupSecondary1Width, setGroupSecondary1Width] = useState(180)
  const [groupSecondary2Label, setGroupSecondary2Label] = useState('Button')
  const [groupSecondary2Type, setGroupSecondary2Type] = useState('secondary')
  const [groupSecondary2Size, setGroupSecondary2Size] = useState('large')
  const [groupSecondary2State, setGroupSecondary2State] = useState('default')
  const [groupSecondary2Leading, setGroupSecondary2Leading] = useState(true)
  const [groupSecondary2Trailing, setGroupSecondary2Trailing] = useState(true)
  const [groupSecondary2Width, setGroupSecondary2Width] = useState(160)
  const [groupTextLabel, setGroupTextLabel] = useState('Button')
  const [groupTextType, setGroupTextType] = useState('secondary')
  const [groupTextSize, setGroupTextSize] = useState('large')
  const [groupTextState, setGroupTextState] = useState('default')
  const [groupTextLeading, setGroupTextLeading] = useState(true)
  const [groupTextTrailing, setGroupTextTrailing] = useState(true)
  const [groupTextWidth, setGroupTextWidth] = useState(140)
  const [badgeSize, setBadgeSize] = useState('small')
  const [badgeLabel, setBadgeLabel] = useState('1')
  const [badgeStroke, setBadgeStroke] = useState(false)
  const [menuItemLabel, setMenuItemLabel] = useState('Label')
  const [menuItemState, setMenuItemState] = useState('default')
  const [menuItemTrailing, setMenuItemTrailing] = useState(true)
  const [menuItemCount, setMenuItemCount] = useState('')
  const [menuCount, setMenuCount] = useState(3)
  const [menuInteraction, setMenuInteraction] = useState(true)
  const [menuItem1Label, setMenuItem1Label] = useState('Label')
  const [menuItem1Variant, setMenuItem1Variant] = useState('default')
  const [menuItem1Pressed, setMenuItem1Pressed] = useState(false)
  const [menuItem1Trailing, setMenuItem1Trailing] = useState(true)
  const [menuItem1Count, setMenuItem1Count] = useState('')
  const [menuItem2Label, setMenuItem2Label] = useState('Label')
  const [menuItem2Variant, setMenuItem2Variant] = useState('default')
  const [menuItem2Pressed, setMenuItem2Pressed] = useState(false)
  const [menuItem2Trailing, setMenuItem2Trailing] = useState(true)
  const [menuItem2Count, setMenuItem2Count] = useState('')
  const [menuItem3Label, setMenuItem3Label] = useState('Label')
  const [menuItem3Variant, setMenuItem3Variant] = useState('default')
  const [menuItem3Pressed, setMenuItem3Pressed] = useState(false)
  const [menuItem3Trailing, setMenuItem3Trailing] = useState(true)
  const [menuItem3Count, setMenuItem3Count] = useState('')
  const [textFieldLabel, setTextFieldLabel] = useState('Label')
  const [textFieldOptional, setTextFieldOptional] = useState(true)
  const [textFieldSupportingText, setTextFieldSupportingText] = useState('Supporting text')
  const [textFieldShowLabelArea, setTextFieldShowLabelArea] = useState(true)
  const [textFieldShowSupportingText, setTextFieldShowSupportingText] = useState(true)
  const [textFieldState, setTextFieldState] = useState('enabled')
  const [textFieldTypingState, setTextFieldTypingState] = useState('to-type')
  const [textFieldPrefix, setTextFieldPrefix] = useState('Prefix')
  const [textFieldHint, setTextFieldHint] = useState('Hint text')
  const [textFieldValue, setTextFieldValue] = useState('Entered text')
  const [textFieldLeadingIcon, setTextFieldLeadingIcon] = useState(true)
  const [textFieldTrailingIcon, setTextFieldTrailingIcon] = useState(true)
  const [textFieldActionButton, setTextFieldActionButton] = useState(true)
  const [textFieldActionLabel, setTextFieldActionLabel] = useState('Button')
  const [textFieldActionTrailing, setTextFieldActionTrailing] = useState(true)
  const [textFieldClearButton, setTextFieldClearButton] = useState(true)
  const [digitFieldLength, setDigitFieldLength] = useState(6)
  const [digitFieldValue, setDigitFieldValue] = useState('')
  const [digitFieldState, setDigitFieldState] = useState('enabled')
  const [digitFieldTypingState, setDigitFieldTypingState] = useState('to-type')
  const [digitFieldInteraction, setDigitFieldInteraction] = useState(true)
  const [passcodeValue, setPasscodeValue] = useState('')
  const [passcodeState, setPasscodeState] = useState('enabled')
  const [passcodeTypingState, setPasscodeTypingState] = useState('to-type')
  const [passcodeInteraction, setPasscodeInteraction] = useState(true)
  const [radioSelected, setRadioSelected] = useState(true)
  const [radioState, setRadioState] = useState('enabled')
  const [radioInteraction, setRadioInteraction] = useState(true)
  const [iconVariant, setIconVariant] = useState('line')
  const [iconName, setIconName] = useState('chevron_right_ltr')
  const [iconSize, setIconSize] = useState('xs')
  const [iconColor, setIconColor] = useState('text icon/neutral/primary')
  const buttonTextTokens = {
    primary: 'button/primary/text-on',
    secondary: 'button/secondary/text-on',
    'primary-danger': 'button/danger primary/text-on',
    'secondary-danger': 'button/danger secondary/text-on',
  }
  const fabIconColor = buttonTextTokens[fabType] || buttonTextTokens.primary
  const buttonCodeSample = `<Button
  variant="default"
  label="Button"
  size="${buttonSize}"
  type="${buttonType}"
  state="${buttonState}"
  loading={${buttonLoading}}
  showLeadingIcon={${buttonLeading}}
  showTrailingIcon={${buttonTrailing}}
  leadingIcon={<ArrowIcon />}
  trailingIcon={<ArrowIcon />}
/>`
  const textButtonCodeSample = `<Button
  variant="text"
  label="Button"
  size="${textButtonSize}"
  type="${textButtonType}"
  state="${textButtonState}"
  showLeadingIcon={${textButtonLeading}}
  showTrailingIcon={${textButtonTrailing}}
  leadingIcon={<ArrowIcon />}
  trailingIcon={<ArrowIcon />}
/>`
  const iconButtonCodeSample = `<Button
  variant="icon"
  size="${iconButtonSize}"
  type="${iconButtonType}"
  state="${iconButtonState}"
  icon={<Icon name="${iconButtonIconName}" variant="line" />}
/>`
  const buttonGroupCodeSample = `<ButtonGroup
  layout="${groupLayout}"
  showPrimaryButton={${showGroupPrimary}}
  showSecondaryButton1={${showGroupSecondary1}}
  showSecondaryButton2={${showGroupSecondary2}}
  showTextButton={${showGroupText}}
  primaryButtonProps={{
    labelText: "${groupPrimaryLabel}",
    size: "${groupPrimarySize}",
    type: "${groupPrimaryType}",
    state: "${groupPrimaryState}",
    showLeadingIcon: ${groupPrimaryLeading},
    showTrailingIcon: ${groupPrimaryTrailing}${
      groupLayout === 'horizontal' ? `,\n    style: { width: ${groupPrimaryWidth} }` : ''
    }
  }}
  secondaryButton1Props={{
    labelText: "${groupSecondary1Label}",
    size: "${groupSecondary1Size}",
    type: "${groupSecondary1Type}",
    state: "${groupSecondary1State}",
    showLeadingIcon: ${groupSecondary1Leading},
    showTrailingIcon: ${groupSecondary1Trailing}${
      groupLayout === 'horizontal' ? `,\n    style: { width: ${groupSecondary1Width} }` : ''
    }
  }}
  secondaryButton2Props={{
    labelText: "${groupSecondary2Label}",
    size: "${groupSecondary2Size}",
    type: "${groupSecondary2Type}",
    state: "${groupSecondary2State}",
    showLeadingIcon: ${groupSecondary2Leading},
    showTrailingIcon: ${groupSecondary2Trailing}${
      groupLayout === 'horizontal' ? `,\n    style: { width: ${groupSecondary2Width} }` : ''
    }
  }}
  textButtonProps={{
    labelText: "${groupTextLabel}",
    size: "${groupTextSize}",
    type: "${groupTextType}",
    state: "${groupTextState}",
    showLeadingIcon: ${groupTextLeading},
    showTrailingIcon: ${groupTextTrailing}${
      groupLayout === 'horizontal' ? `,\n    style: { width: ${groupTextWidth} }` : ''
    }
  }}
/>${'\n\n'}{/* Button props use the same <Button /> component */}
<Button
  variant="default"
  labelText="${groupPrimaryLabel}"
  size="${groupPrimarySize}"
  type="${groupPrimaryType}"
  state="${groupPrimaryState}"
  showLeadingIcon={${groupPrimaryLeading}}
  showTrailingIcon={${groupPrimaryTrailing}}
  leadingIcon={<ArrowIcon />}
  trailingIcon={<ArrowIcon />}
/>`
  const badgeCodeSample = `<Badge
  size="${badgeSize}"${
    badgeSize === 'large' ? `\n  labelText="${badgeLabel}"` : ''
  }
  showStroke={${badgeStroke}}
/>`
  const menuItemCodeSample = `<MenuItem
  labelText="${menuItemLabel}"
  state="${menuItemState}"
  showTrailingIcon={${menuItemTrailing}}${
    menuItemCount ? `\n  count="${menuItemCount}"` : ''
  }
/>`
  const menuPreviewBaseItems = [
    {
      id: 'menu-preview-1',
      labelText: menuItem1Label,
      state: menuItem1Variant,
      pressed: menuItem1Pressed,
      showTrailingIcon: menuItem1Trailing,
      count: menuItem1Count,
    },
    {
      id: 'menu-preview-2',
      labelText: menuItem2Label,
      state: menuItem2Variant,
      pressed: menuItem2Pressed,
      showTrailingIcon: menuItem2Trailing,
      count: menuItem2Count,
    },
    {
      id: 'menu-preview-3',
      labelText: menuItem3Label,
      state: menuItem3Variant,
      pressed: menuItem3Pressed,
      showTrailingIcon: menuItem3Trailing,
      count: menuItem3Count,
    },
  ]
  const menuPreviewItems = Array.from({ length: menuCount }, (_, index) => {
    const item = menuPreviewBaseItems[index] || menuPreviewBaseItems[2]
    return { ...item, id: `${item.id}-${index}` }
  })
  const menuCodeSample = `<Menu
  items={[
    {
      labelText: "${menuItem1Label}",
      state: "${menuItem1Variant}",
      pressed: ${menuItem1Pressed},
      showTrailingIcon: ${menuItem1Trailing},
      count: "${menuItem1Count}",
    },
    {
      labelText: "${menuItem2Label}",
      state: "${menuItem2Variant}",
      pressed: ${menuItem2Pressed},
      showTrailingIcon: ${menuItem2Trailing},
      count: "${menuItem2Count}",
    },
    {
      labelText: "${menuItem3Label}",
      state: "${menuItem3Variant}",
      pressed: ${menuItem3Pressed},
      showTrailingIcon: ${menuItem3Trailing},
      count: "${menuItem3Count}",
    },
  ]}
  count={${menuCount}}
  itemProps={{
    enableInteraction: ${menuInteraction}
  }}
/>`
  const textFieldCodeSample = `<TextField
  labelText="${textFieldLabel}"
  showOptional={${textFieldOptional}}
  supportingText="${textFieldSupportingText}"
  showLabelArea={${textFieldShowLabelArea}}
  showSupportingTextArea={${textFieldShowSupportingText}}
  state="${textFieldState}"
  typingState="${textFieldTypingState}"
  prefixText="${textFieldPrefix}"
  hintText="${textFieldHint}"
  valueText="${textFieldValue}"
  showLeadingIcon={${textFieldLeadingIcon}}
  showTrailingIcon={${textFieldTrailingIcon}}
  showActionButton={${textFieldActionButton}}
  actionLabel="${textFieldActionLabel}"
  showActionTrailingIcon={${textFieldActionTrailing}}
  showClearButton={${textFieldClearButton}}
/>`
  const digitFieldCodeSample = `<DigitField
  length={${digitFieldLength}}
  value="${digitFieldValue}"
  state="${digitFieldState}"
  typingState="${digitFieldTypingState}"
  enableInteraction={${digitFieldInteraction}}
/>`
  const passcodeCodeSample = `<Passcode
  value="${passcodeValue}"
  state="${passcodeState}"
  typingState="${passcodeTypingState}"
  enableInteraction={${passcodeInteraction}}
/>`
  const radioCodeSample = `<Radio
  selected={${radioSelected}}
  state="${radioState}"
  enableInteraction={${radioInteraction}}
/>`
  const fabCodeSample = `<Button
  variant="fab"
  size="${fabSize}"
  type="${fabType}"
  state="${fabState}"
  loading={${fabLoading}}
  icon={<Icon name="${fabIconName}" variant="line" size={24} color="${fabIconColor}" />}
/>`
  const iconCodeSample = `<Icon
  name="${iconName}"
  variant="${iconVariant}"
  size="${iconSize}"
  color="${iconColor}"
/>`
  const semanticTokens = themeView === 'light' ? semanticLight : semanticDark
  const semanticGroups = groupSemanticTokens(semanticTokens)
  const isDark = themeView === 'dark'
  const botim = {
    primary: primitiveColors.botimBlue,
    accent: primitiveColors.nonPhotoBlue,
    neutral: primitiveColors.oxfordBlue,
  }

  const theme = {
    pageClass: isDark ? 'text-white' : 'text-[#080809]',
    pageStyle: isDark
      ? {
          backgroundColor: botim.neutral[900],
          backgroundImage: `radial-gradient(900px 420px at 20% -10%, ${botim.neutral[700]}55, transparent), radial-gradient(900px 520px at 90% 0%, ${botim.neutral[800]}66, transparent)`,
        }
      : {
          backgroundColor: botim.primary[50],
          backgroundImage: `radial-gradient(900px 520px at 20% -10%, ${botim.accent[200]}, transparent), radial-gradient(900px 420px at 90% 0%, ${botim.primary[100]}, transparent)`,
        },
    headerClass: '',
    headerStyle: {
      backgroundImage: isDark
        ? `linear-gradient(90deg, ${botim.neutral[900]} 0%, ${botim.neutral[800]} 100%)`
        : `linear-gradient(90deg, #ffffff 0%, ${botim.accent[100]} 100%)`,
      borderBottom: `1px solid ${isDark ? botim.neutral[800] : botim.primary[200]}`,
    },
    surfaceClass: '',
    surfaceStyle: {
      backgroundColor: isDark ? `${botim.neutral[700]}aa` : 'rgba(255, 255, 255, 0.92)',
      border: `1px solid ${isDark ? botim.neutral[600] : botim.primary[200]}`,
      boxShadow: isDark
        ? `0 18px 40px ${botim.neutral[900]}aa`
        : `0 18px 40px ${botim.primary[700]}1a`,
      backdropFilter: 'blur(12px)',
      borderRadius: '24px',
    },
    textPrimary: isDark ? 'text-white' : 'text-[#080809]',
    textSecondary: isDark ? 'text-[#CAC4D0]' : 'text-[#49454F]',
    textTertiary: isDark ? 'text-[#938F99]' : 'text-[#79747E]',
    textMuted: isDark ? 'text-[#938F99]' : 'text-[#79747E]',
    navActiveClass: 'text-white',
    navActiveStyle: {
      backgroundColor: isDark ? botim.primary[600] : botim.primary[600],
      boxShadow: `0 12px 24px ${botim.primary[700]}33`,
    },
    navHoverClass: isDark ? 'hover:bg-white/5' : 'hover:bg-white',
    subnavClass: isDark
      ? 'text-[#938F99] hover:text-white'
      : 'text-[#79747E] hover:text-[#080809]',
    swatchBorder: 'border-transparent',
    buttonClass: '',
    buttonStyle: {
      backgroundColor: isDark ? botim.primary[900] : botim.primary[100],
      borderColor: isDark ? botim.primary[800] : botim.primary[200],
      border: `1px solid ${isDark ? botim.primary[800] : botim.primary[200]}`,
      color: isDark ? '#EADDFF' : botim.primary[900],
    },
    toggleGroupClass: '',
    toggleGroupStyle: {
      backgroundColor: isDark ? 'rgba(1, 35, 255, 0.14)' : 'rgba(255, 255, 255, 0.75)',
      border: `1px solid ${isDark ? botim.neutral[800] : botim.primary[200]}`,
      borderRadius: '24px',
    },
    toggleActiveClass: 'text-white',
    toggleActiveStyle: {
      backgroundColor: botim.primary[600],
      boxShadow: `0 10px 24px ${botim.primary[700]}40`,
    },
    toggleInactiveClass: isDark
      ? 'text-[#CAC4D0] hover:text-white'
      : 'text-[#49454F] hover:text-[#080809]',
  }
  const successColor = resolvePrimitiveReference(
    semanticTokens['text icon/functional/success'],
  )
  const dangerColor = resolvePrimitiveReference(
    semanticTokens['text icon/functional/danger'],
  )
  const successSurface = resolvePrimitiveReference(
    semanticTokens['notification/success/bg'],
  )
  const dangerSurface = resolvePrimitiveReference(
    semanticTokens['notification/error/bg'],
  )
  const softSurface = resolvePrimitiveReference(
    semanticTokens['background/neutral/secondary'],
  )
  const groupArrowIcon = (
    <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
      <path
        d="M5 12h12m0 0-4-4m4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  )
  const showHorizontalWidths = groupLayout === 'horizontal'

  const spacingEntries = Object.entries(spacingTokens).sort(sortByValue)
  const radiusEntries = Object.entries(radiusTokens).sort(sortByValue)

  const accessibilityScale = [
    { label: '100%', factor: 1 },
    { label: '85%', factor: 0.85 },
    { label: '130%', factor: 1.3 },
    { label: '155%', factor: 1.55 },
  ]

  const horizontalSemantic = Object.entries(semanticSpacing.horizontal || {})
  const verticalSemantic = Object.entries(semanticSpacing.vertical || {})

  useEffect(() => {
    document.documentElement.dataset.theme = themeView
    localStorage.setItem('ds-theme', themeView)
  }, [themeView])

  const foundationSections = [
    {
      title: 'Layout',
      description: 'Mobile-first layout principles for Botim apps on phone and foldable devices.',
      content: (
        <div className="space-y-16">
          <section className="space-y-8">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="flex-1 space-y-6">
                <div 
                  className={`p-8 rounded-3xl border`}
                  style={{
                    backgroundColor: isDark ? 'rgba(65, 97, 255, 0.05)' : botim.primary[50],
                    borderColor: isDark ? 'rgba(65, 97, 255, 0.2)' : botim.primary[100]
                  }}
                >
                  <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${theme.textPrimary}`}>
                    <Icon name="expand_01" size={20} /> Mobile-First Composition
                  </h3>
                  <p className={`text-base leading-relaxed ${theme.textSecondary}`}>
                    Focus on the <strong>Compact</strong> window size class for standard mobile devices. Ensure layouts are responsive to both portrait and landscape orientations, and adapt for foldable screens using <strong>Medium</strong> class principles.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Safe Area', desc: 'Respect system status bars, notches, and home indicators to prevent content overlap.' },
                    { title: 'Touch Targets', desc: 'Maintain a minimum 48x48dp area for all interactive elements to ensure reliable tapping.' }
                  ].map(item => (
                    <div key={item.title} className={`p-6 rounded-2xl border ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                      <h4 className={`font-bold mb-2 ${theme.textPrimary}`}>{item.title}</h4>
                      <p className={`text-sm ${theme.textSecondary}`}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div 
                className={`w-full lg:w-[320px] aspect-[9/19.5] rounded-[48px] border-[8px] overflow-hidden flex flex-col relative ${isDark ? 'border-neutral-800' : 'border-neutral-900 shadow-2xl'}`}
                style={{
                  backgroundColor: isDark ? botim.neutral[900] : '#ffffff',
                }}
              >
                {/* Mock Phone UI */}
                <div className="h-6 w-full flex justify-center items-end pb-1">
                  <div className="w-20 h-4 bg-black rounded-full" />
                </div>
                <div className="flex-1 p-4 flex flex-col gap-4">
                  <div className="h-12 w-full bg-blue-500/10 rounded-2xl flex items-center px-4 gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20" />
                    <div className="h-2 flex-1 bg-blue-500/20 rounded" />
                  </div>
                  <div className="flex-1 border-2 border-dashed border-blue-500/20 rounded-3xl p-4 flex flex-col gap-4">
                    <div className="h-32 w-full bg-blue-500/5 rounded-2xl" />
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-24 bg-blue-500/5 rounded-2xl" />
                      <div className="h-24 bg-blue-500/5 rounded-2xl" />
                    </div>
                    <div className="h-32 w-full bg-blue-500/5 rounded-2xl" />
                  </div>
                  <div className="h-16 w-full flex justify-around items-center bg-blue-500/10 rounded-2xl px-4">
                    {[1,2,3,4].map(i => <div key={i} className="w-8 h-8 rounded-full bg-blue-500/20" />)}
                  </div>
                </div>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[8px] font-bold text-neutral-500 uppercase">Phone Layout</div>
              </div>
            </div>
          </section>

          <section className="space-y-8">
            <h2 className={`text-3xl font-bold tracking-tight ${theme.textPrimary}`}>Mobile Constraints</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { term: 'Thumb Zone', desc: 'Place primary actions within the natural reach of a user\'s thumb, typically the bottom 2/3 of the screen.' },
                { term: 'Keyline', desc: 'Standard 16dp or 24px horizontal margin from screen edges for consistent vertical alignment.' },
                { term: 'Gutter', desc: 'Standard 8dp or 12px spacing between individual elements within a card or list.' },
                { term: 'Fold Support', desc: 'Avoid placing critical information or interactive elements across the physical hinge of foldable devices.' },
                { term: 'Density', desc: 'Support multiple screen densities (xhdpi, xxhdpi) by using vector icons and relative spacing tokens.' },
                { term: 'Orientation', desc: 'Gracefully handle portrait to landscape transitions without losing user scroll position or input state.' }
              ].map(item => (
                <div 
                  key={item.term} 
                  className={`p-6 rounded-2xl border transition-all hover:shadow-lg`}
                  style={{
                    backgroundColor: isDark ? botim.neutral[800] : '#ffffff',
                    borderColor: isDark ? botim.neutral[700] : botim.primary[200]
                  }}
                >
                  <div className="text-blue-500 font-bold mb-2 text-sm uppercase tracking-wider">{item.term}</div>
                  <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8 border-t border-slate-800/20 pt-16">
            <h2 className={`text-3xl font-bold tracking-tight ${theme.textPrimary}`}>Best Practices</h2>
            <div 
              className={`p-8 rounded-[32px] border`}
              style={{
                backgroundColor: isDark ? botim.neutral[900] : '#ffffff',
                borderColor: isDark ? botim.neutral[800] : botim.primary[200]
              }}
            >
               <ul className="space-y-6">
                 {[
                   'Prioritize one primary action per screen, usually at the bottom.',
                   'Respect the system navigation bar and notch areas.',
                   'Use standard vertical scrolling for long content lists.',
                   'Maintain 16dp minimum horizontal padding for readability.',
                   'Design for one-handed use by placing frequent actions at the bottom.'
                 ].map((text, i) => (
                   <li key={i} className="flex gap-4">
                     <Icon name="plus_circle" size={20} color={isDark ? botim.primary[400] : botim.primary[600]} />
                     <span className={`text-lg ${theme.textSecondary}`}>{text}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </section>
        </div>
      )
    },
    { title: 'Content design', description: 'Guidelines for writing and structuring content.', content: <div className={`p-12 text-center rounded-3xl border border-dashed ${theme.surfaceClass}`} style={theme.surfaceStyle}><p className={theme.textSecondary}>Documentation coming soon.</p></div> },
    { title: 'Design tokens', description: 'The visual atoms of our design system.', content: <div className={`p-12 text-center rounded-3xl border border-dashed ${theme.surfaceClass}`} style={theme.surfaceStyle}><p className={theme.textSecondary}>Documentation coming soon.</p></div> },
    { title: 'Code connect', description: 'Bridging the gap between Figma and Code.', content: <div className={`p-12 text-center rounded-3xl border border-dashed ${theme.surfaceClass}`} style={theme.surfaceStyle}><p className={theme.textSecondary}>Documentation coming soon.</p></div> },
    { title: 'Typography', description: 'Type scale and font families used in the system.', content: <div className={`p-12 text-center rounded-3xl border border-dashed ${theme.surfaceClass}`} style={theme.surfaceStyle}><p className={theme.textSecondary}>Documentation coming soon.</p></div> },
    {
      title: 'Colors',
      description:
        'Primitive palette used to define semantic color tokens across components.',
      content: (
        <div className="space-y-12">
          {colorSections.map((section) => (
            <section key={section.title} id={section.id} className="space-y-8">
              <div className="space-y-3">
                <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
                  {section.title}
                </h2>
                <p className={`text-sm ${theme.textSecondary}`}>
                  {section.description}
                </p>
              </div>
              <div className="space-y-10">
                {section.palettes.map((palette) => (
                  <Palette
                    key={`${section.title}-${palette.name}`}
                    name={palette.name}
                    tokens={palette.tokens}
                    theme={theme}
                  />
                ))}
              </div>
            </section>
          ))}
          <section id="semantic-tokens" className="space-y-8">
              <div className="space-y-3">
                <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
                  Semantic tokens
                </h2>
                <p className={`text-sm ${theme.textSecondary}`}>
                  Component-ready tokens that reference primitives. Switch
                  between light and dark to review each palette.
                </p>
            </div>

            <div className="space-y-12">
              {Object.entries(semanticGroups)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([group, entries]) => (
                  <div key={group} className="space-y-4">
                    <div
                      className={`text-sm font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      {formatGroupTitle(group)}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {entries
                        .sort((a, b) => a.token.localeCompare(b.token))
                        .map(({ token, value }) => (
                          <ColorRow
                            key={`${group}-${token}`}
                            name={token}
                            hex={resolvePrimitiveReference(value)}
                            meta={value}
                            theme={theme}
                          />
                        ))}
                    </div>
                  </div>
                ))}
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Logos',
      description: 'Primary Botim logo suite including wordmarks and app icons.',
      content: (
        <div className="space-y-16">
          <section className="space-y-6">
            <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>App Logo</h3>
            <div
              className={`rounded-3xl border p-10 ${theme.surfaceClass} flex items-center justify-center gap-12`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-col items-center gap-4">
                <AppLogo size={120} />
                <span className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Default</span>
              </div>
              <div className="flex flex-col items-center gap-4">
                <AppLogo size={60} />
                <span className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Small</span>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>Branding Wordmarks</h3>
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div 
                  className="rounded-2xl border p-8"
                  style={{
                    backgroundColor: '#ffffff',
                    borderColor: botim.primary[200]
                  }}
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-8">
                    Light Mode
                  </div>
                  <div className="flex flex-col gap-8">
                    {['Botim Main', 'Botim Pay', 'Botim Money', 'Botim Invest', 'Botim Credit'].map((type) => (
                      <div key={type} className="flex items-center justify-between gap-4">
                        <span className="text-sm font-medium text-slate-600">{type}</span>
                        <BrandingLogo type={type} height={28} />
                      </div>
                    ))}
                  </div>
                </div>
                <div 
                  className="rounded-2xl border p-8"
                  style={{
                    backgroundColor: botim.neutral[900],
                    borderColor: botim.neutral[800]
                  }}
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-8">
                    Dark Mode
                  </div>
                  <div className="flex flex-col gap-8">
                    {['Botim Main', 'Botim Pay', 'Botim Money', 'Botim Invest', 'Botim Credit'].map((type) => (
                      <div key={type} className="flex items-center justify-between gap-4">
                        <span className="text-sm font-medium text-slate-300">{type}</span>
                        <BrandingLogo type={type} height={28} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Icons',
      description:
        'Line and solid icon assets with size and color tokens for system use.',
      content: (
        <div className="space-y-10">
          <section id="component-overview" className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-center gap-6">
                {[
                  { name: 'chevron_right_ltr', variant: 'line' },
                  { name: 'chevron_right_ltr', variant: 'solid' },
                  { name: 'coin_swap', variant: 'line' },
                  { name: 'coin_swap', variant: 'solid' },
                  { name: 'credit_card_edit', variant: 'line' },
                  { name: 'credit_card_edit', variant: 'solid' },
                  { name: 'safe_01', variant: 'line' },
                  { name: 'safe_01', variant: 'solid' },
                ].map((item) => (
                  <div key={`${item.name}-${item.variant}`} className="flex items-center gap-3">
                    <Icon
                      name={item.name}
                      variant={item.variant}
                      size="xs"
                      color="text icon/neutral/primary"
                    />
                    
                    <div className={`text-xs ${theme.textSecondary}`}>
                      {item.name} · {item.variant}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="component-playground" className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Variant
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setIconVariant(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={iconVariant}
                    >
                      <option value="line">Line</option>
                      <option value="solid">Solid</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Icon
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setIconName(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={iconName}
                    >
                      {['chevron_right_ltr', 'coin_swap', 'credit_card_edit', 'safe_01'].map(
                        (name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ),
                      )}
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Size
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setIconSize(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={iconSize}
                    >
                      {['xxs', 'xs', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'].map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Color
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setIconColor(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={iconColor}
                    >
                      {[
                        'text icon/neutral/primary',
                        'text icon/neutral/secondary',
                        'text icon/neutral/placeholder',
                        'text icon/neutral/disabled',
                        'text icon/neutral/inverse',
                        'text icon/neutral/inverse secondary',
                        'text icon/functional/link',
                        'text icon/functional/info',
                        'text icon/functional/success',
                        'text icon/functional/warning',
                        'text icon/functional/danger',
                        'button/primary/text-on',
                        'button/secondary/text-on',
                        'button/danger primary/text-on',
                        'button/danger secondary/text-on',
                      ].map((color) => (
                        <option key={color} value={color}>
                          {color}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <Icon
                      name={iconName}
                      variant={iconVariant}
                      size={iconSize}
                      color={iconColor}
                    />
                    <div className={`text-sm ${theme.textSecondary}`}>
                      {iconName} · {iconVariant} · {iconSize}
                    </div>
                  </div>
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(iconCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {iconCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      ),
    },
    {
      title: 'Spacing',
      description:
        'Spacing tokens separate elements inside components and layout blocks — both horizontally and vertically.',
      content: (
        <div className="space-y-12">
          <section id="component-specs" className="space-y-4">
            <p className={`max-w-3xl text-base ${theme.textSecondary}`}>
              Our spacing scale helps make things consistent, while also making
              content easier to scan in a screen layout.
            </p>
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="grid gap-4 sm:grid-cols-3">
                {[16, 20, 32, 40, 56, 64].map((size) => (
                  <div key={size} className="space-y-2">
                    <div
                      className={`h-10 w-full rounded-xl ${theme.swatchBorder}`}
                      style={{ borderWidth: 1, width: `${size * 6}px` }}
                    />
                    <div className={`text-xs ${theme.textTertiary}`}>
                      {Object.keys(spacingTokens).find(
                        (key) => spacingTokens[key] === size,
                      ) || `space-${size}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="component-playground" className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Foundational tokens
            </h2>
            <p className={`text-sm ${theme.textSecondary}`}>
              We use foundational tokens to set up all of our components and
              templates. They are used as a base for our semantic tokens.
            </p>
            <div
              className={`rounded-2xl border ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="grid grid-cols-[1fr_1fr] border-b border-dashed border-slate-300/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                <div>Name</div>
                <div>Value</div>
              </div>
              <div className="divide-y divide-dashed divide-slate-300/40">
                {spacingEntries.map(([token, value]) => (
                  <div key={token} className="grid grid-cols-[1fr_1fr] px-5 py-3">
                    <div className={`text-sm ${theme.textPrimary}`}>{token}</div>
                    <div className={`text-sm ${theme.textSecondary}`}>
                      {formatPx(value)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Accessibility scaling
            </h2>
            <p className={`text-sm ${theme.textSecondary}`}>
              When screens are increased in size, spacing scales up to keep
              content readable and balanced.
            </p>
            <div
              className={`rounded-2xl border ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="grid grid-cols-[1fr_repeat(4,_minmax(0,_1fr))] border-b border-dashed border-slate-300/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                <div>Token</div>
                {accessibilityScale.map((scale) => (
                  <div key={scale.label}>{scale.label}</div>
                ))}
              </div>
              <div className="divide-y divide-dashed divide-slate-300/40">
                {spacingEntries.map(([token, value]) => (
                  <div
                    key={token}
                    className="grid grid-cols-[1fr_repeat(4,_minmax(0,_1fr))] px-5 py-3"
                  >
                    <div className={`text-sm ${theme.textPrimary}`}>{token}</div>
                    {accessibilityScale.map((scale) => (
                      <div key={scale.label} className={`text-sm ${theme.textSecondary}`}>
                        {formatPx(Math.round(Number(value) * scale.factor))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Semantic tokens
            </h2>
            <p className={`text-sm ${theme.textSecondary}`}>
              Use semantic tokens from the design system. They map to
              foundational tokens so you don’t have to remember raw sizes.
            </p>
            <div
              className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <ul className={`space-y-2 text-sm ${theme.textSecondary}`}>
                <li>Use semantic tokens from the design system.</li>
                <li>Use semantic tokens, not foundational tokens in your work.</li>
                <li>Don’t use custom or hard-coded values.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Horizontal
            </h2>
            <p className={`text-sm ${theme.textSecondary}`}>
              Horizontal spacing refers to elements that go next to each other.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {horizontalSemantic.map(([token, reference]) => (
                <TokenCard
                  key={token}
                  name={token}
                  value={resolveSpacingReference(reference)}
                  theme={theme}
                  example={
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-lg ${theme.swatchBorder}`} style={{ borderWidth: 1 }} />
                      <div
                        className={`h-2 rounded-full ${theme.swatchBorder}`}
                        style={{
                          borderWidth: 1,
                          width: `${Number(resolveSpacingReference(reference)) * 4}px`,
                        }}
                      />
                      <div className={`h-8 w-8 rounded-lg ${theme.swatchBorder}`} style={{ borderWidth: 1 }} />
                    </div>
                  }
                />
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Vertical
            </h2>
            <p className={`text-sm ${theme.textSecondary}`}>
              Vertical spacing refers to how sections of a screen are separated.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {verticalSemantic.map(([token, reference]) => (
                <TokenCard
                  key={token}
                  name={token}
                  value={resolveSpacingReference(reference)}
                  theme={theme}
                  example={
                    <div className="flex flex-col gap-2">
                      <div className={`h-6 rounded-lg ${theme.swatchBorder}`} style={{ borderWidth: 1 }} />
                      <div
                        className={`rounded-full ${theme.swatchBorder}`}
                        style={{
                          borderWidth: 1,
                          height: `${Math.max(
                            6,
                            Number(resolveSpacingReference(reference)) / 2,
                          )}px`,
                        }}
                      />
                      <div className={`h-6 rounded-lg ${theme.swatchBorder}`} style={{ borderWidth: 1 }} />
                    </div>
                  }
                />
              ))}
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Radius',
      description:
        'Radius (or radii) are the rounded corners in components and other pieces of content.',
      content: (
        <div className="space-y-12">
          <section className="space-y-4">
            <p className={`max-w-3xl text-base ${theme.textSecondary}`}>
              Radius tokens give the experience a bolder and more expressive
              appearance when applied consistently across components.
            </p>
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="grid gap-4 sm:grid-cols-3">
                {radiusEntries.map(([token, value]) => (
                  <div key={token} className="space-y-2">
                    <div
                      className={`h-16 w-full border ${theme.swatchBorder}`}
                      style={{ borderRadius: `${value}px` }}
                    />
                    <div className={`text-xs ${theme.textTertiary}`}>{token}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Scale
            </h2>
            <div
              className={`rounded-2xl border ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="grid grid-cols-[1fr_1fr] border-b border-dashed border-slate-300/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                <div>Name</div>
                <div>Value</div>
              </div>
              <div className="divide-y divide-dashed divide-slate-300/40">
                {radiusEntries.map(([token, value]) => (
                  <div key={token} className="grid grid-cols-[1fr_1fr] px-5 py-3">
                    <div className={`text-sm ${theme.textPrimary}`}>{token}</div>
                    <div className={`text-sm ${theme.textSecondary}`}>
                      {formatPx(value)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Example
            </h2>
            <p className={`text-sm ${theme.textSecondary}`}>
              Patterns such as Card Cluster use the radius tokens with padding to
              ensure the content inside has enough room to breathe.
            </p>
            <RadiusExamples theme={theme} radiusValue={radiusTokens['radius-xl']} />
          </section>
        </div>
      ),
    },
    { title: 'Grid', description: 'Responsive grid system for layout consistency.', content: <div className={`p-12 text-center rounded-3xl border border-dashed ${theme.surfaceClass}`} style={theme.surfaceStyle}><p className={theme.textSecondary}>Documentation coming soon.</p></div> },
    { title: 'Shadows', description: 'Elevation and depth using shadow tokens.', content: <div className={`p-12 text-center rounded-3xl border border-dashed ${theme.surfaceClass}`} style={theme.surfaceStyle}><p className={theme.textSecondary}>Documentation coming soon.</p></div> },
    { title: 'Illustration', description: 'Visual style for system illustrations.', content: <div className={`p-12 text-center rounded-3xl border border-dashed ${theme.surfaceClass}`} style={theme.surfaceStyle}><p className={theme.textSecondary}>Documentation coming soon.</p></div> },
    { title: 'Motion', description: 'Animation principles and timing tokens.', content: <div className={`p-12 text-center rounded-3xl border border-dashed ${theme.surfaceClass}`} style={theme.surfaceStyle}><p className={theme.textSecondary}>Documentation coming soon.</p></div> },
  ]

  const componentSections = [
    {
      title: 'Button',
      description:
        'Normal button variant with token-driven color, size, and icon configuration.',
      content: (
        <div className="space-y-16">
          <section id="component-overview" className="space-y-6">
            <div className="space-y-3">
              <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
                Overview
              </h2>
              <p className={`text-base ${theme.textSecondary}`}>
                Buttons prompt actions in the interface. Use primary for the main
                action, and secondary or danger types for alternatives and
                destructive flows.
              </p>
            </div>
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-center gap-4">
                <Button label="Primary" size="large" type="primary" />
                <Button label="Secondary" size="large" type="secondary" />
                <Button label="Negative" size="large" type="primary-danger" />
                <Button label="Disabled" size="large" type="primary" disabled />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Size
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setButtonSize(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={buttonSize}
                    >
                      <option value="small">Small</option>
                      <option value="large">Large</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Type
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setButtonType(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={buttonType}
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="primary-danger">Primary danger</option>
                      <option value="secondary-danger">Secondary danger</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setButtonState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={buttonState}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>

                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Loading</span>
                    <input
                      checked={buttonLoading}
                      onChange={(event) => setButtonLoading(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Leading icon</span>
                    <input
                      checked={buttonLeading}
                      onChange={(event) => setButtonLeading(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={buttonTrailing}
                      onChange={(event) => setButtonTrailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
          </div>
        </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col gap-6">
                  <Button
                    label="Button"
                    size={buttonSize}
                    type={buttonType}
                    state={buttonState}
                    loading={buttonLoading}
                    showLeadingIcon={buttonLeading}
                    showTrailingIcon={buttonTrailing}
                    leadingIcon={
                      <svg
                        aria-hidden="true"
                        height="24"
                        viewBox="0 0 24 24"
                        width="24"
                      >
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    }
                    trailingIcon={
                      <svg
                        aria-hidden="true"
                        height="24"
                        viewBox="0 0 24 24"
                        width="24"
                      >
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    }
                  />
          <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(buttonCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
            </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {buttonCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="component-specs" className="space-y-8">
            <div className="space-y-2">
              <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
                Specs
              </h2>
              <p className={`text-sm ${theme.textSecondary}`}>
                Developer-facing configuration and token references for the component.
              </p>
            </div>

            <div className="space-y-8">
          <section className="space-y-4">
                <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>
                  Configurable properties
                </h3>
                <div
                  className={`rounded-2xl border ${theme.surfaceClass}`}
                  style={theme.surfaceStyle}
                >
                  <div className="grid grid-cols-[1fr_1fr_1.5fr] border-b border-dashed border-slate-300/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    <div>Property</div>
                    <div>Default</div>
                    <div>Configurable values</div>
                  </div>
                  <div className="divide-y divide-dashed divide-slate-300/40">
                    {[
                      ['Size', 'Large', 'Small, Large'],
                      [
                        'Type',
                        'Primary',
                        'Primary, Secondary, Primary danger, Secondary danger',
                      ],
                      ['Label text', 'Button', 'Any Unicode character'],
                      ['Show leading icon', 'true', 'true, false'],
                      ['Leading icon', 'arrow_narrow_right', 'any icon'],
                      ['Show trailing icon', 'true', 'true, false'],
                      ['Trailing icon', 'arrow_narrow_right', 'any icon'],
                    ].map(([property, value, options]) => (
                      <div
                        key={property}
                        className="grid grid-cols-[1fr_1fr_1.5fr] px-5 py-3"
                      >
                        <div className={`text-sm ${theme.textPrimary}`}>{property}</div>
                        <div className={`text-sm ${theme.textSecondary}`}>{value}</div>
                        <div className={`text-sm ${theme.textSecondary}`}>{options}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>
                  Layout & tokens
                </h3>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div
                    className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                    style={theme.surfaceStyle}
                  >
                    <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Layout constraints
                    </div>
                    <ul className={`mt-3 space-y-2 text-sm ${theme.textSecondary}`}>
                      <li>Width: hug content.</li>
                      <li>Heights: large 56px, small 40px.</li>
                      <li>Padding: 20px/16px (large), 16px/8px (small).</li>
                      <li>Gap between items: 4px.</li>
                      <li>Corner radius: 32px.</li>
                      <li>Icon size: 24x24.</li>
                    </ul>
                  </div>
                  <div
                    className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                    style={theme.surfaceStyle}
                  >
                    <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Tokens (Primary / Default)
                    </div>
                    <ul className={`mt-3 space-y-2 text-sm ${theme.textSecondary}`}>
                      <li>Background: button/primary/bg-default</li>
                      <li>Text: button/primary/text-on</li>
                      <li>Typography: Inter Semi Bold, 16px, line-height 100%</li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </section>

          <section id="component-guidelines" className="space-y-12">
            <div className="space-y-2">
              <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
                Guidelines
              </h2>
              <p className={`text-sm ${theme.textSecondary}`}>
                Usage guidance and AI-ready constraints for the button component.
              </p>
            </div>

            <div className="space-y-14">
                <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
                  <div className="space-y-4">
                    <div className={`text-3xl font-semibold ${theme.textPrimary}`}>Button</div>
                    <p className={`text-base ${theme.textSecondary}`}>
                      A button lets the user perform an action with a tap or a click.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Quick rules
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {[
                        'One primary per page',
                        'No new tokens',
                        'Do not truncate text',
                        'Secondary ≠ negative',
                      ].map((label) => (
                        <span
                          key={label}
                          className={`rounded-full border px-3 py-1 text-xs ${theme.textSecondary}`}
                          style={{
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                          }}
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
                  <div className={`text-2xl font-semibold ${theme.textPrimary}`}>When to use</div>
                  <div className="grid gap-8 lg:grid-cols-2">
                    <div className="space-y-4">
                      <div className={`text-sm font-semibold ${theme.textPrimary}`}>Use a button</div>
                      <ul className="space-y-4 text-sm">
                        <li className="flex items-start gap-3">
                          <span
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold"
                            style={{ color: successColor, border: `1px solid ${successColor}` }}
                          >
                            OK
                          </span>
                          <span className={theme.textSecondary}>
                            When the user needs to perform an action, like initiating a flow or confirming something.
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <div className={`text-sm font-semibold ${theme.textPrimary}`}>Don’t use a button</div>
                      <ul className="space-y-4 text-sm">
                        {[
                          'When you want to link to other pages or external resources (use a link instead).',
                          'For hierarchical navigation where the user goes deeper into the product (use a navigation option instead).',
                        ].map((text) => (
                          <li key={text} className="flex items-start gap-3">
                            <span
                              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold"
                              style={{ color: dangerColor, border: `1px solid ${dangerColor}` }}
                            >
                              NO
                            </span>
                            <span className={theme.textSecondary}>{text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
                  <div className={`text-2xl font-semibold ${theme.textPrimary}`}>Types</div>
                  <div className="space-y-6">
                    <p className={`text-sm ${theme.textSecondary}`}>
                      There are two button types that emphasize the nature of the action.
                    </p>
                    <div className="grid gap-6 lg:grid-cols-2">
                      <div className="rounded-2xl border p-6" style={{ backgroundColor: softSurface }}>
                        <div className="flex justify-center">
                          <Button label="Default" size="small" type="primary" />
                        </div>
                        <div className={`mt-4 text-sm ${theme.textSecondary}`}>
                          <div className={`font-semibold ${theme.textPrimary}`}>Default</div>
                          Default is the standard button type that conveys a general action. Use this by default.
                        </div>
                      </div>
                      <div className="rounded-2xl border p-6" style={{ backgroundColor: softSurface }}>
                        <div className="flex justify-center">
                          <Button label="Negative" size="small" type="primary-danger" />
                        </div>
                        <div className={`mt-4 text-sm ${theme.textSecondary}`}>
                          <div className={`font-semibold ${theme.textPrimary}`}>Negative</div>
                          Use negative for confirming destructive actions, like canceling a transfer or closing a balance.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
                  <div className={`text-2xl font-semibold ${theme.textPrimary}`}>Priorities</div>
                  <div className="space-y-6">
                    <p className={`text-sm ${theme.textSecondary}`}>
                      Priorities set a visual hierarchy to help more important actions take precedence.
                    </p>
                    <div className="grid gap-6 lg:grid-cols-2">
                      <div className="rounded-2xl border p-6" style={{ backgroundColor: successSurface }}>
                        <div className="space-y-3">
                          <Button label="Primary" size="large" type="primary" fullWidth />
                          <Button label="Secondary" size="large" type="secondary" fullWidth />
                          <Button label="Tertiary" size="large" variant="text" type="secondary" fullWidth />
                        </div>
                        <div className="mt-4 flex items-start gap-3 text-sm">
                          <span
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold"
                            style={{ color: successColor, border: `1px solid ${successColor}` }}
                          >
                            OK
                          </span>
                          <span className={theme.textSecondary}>
                            Use one primary button per page to indicate the most important action.
                          </span>
                        </div>
                      </div>
                      <div className="rounded-2xl border p-6" style={{ backgroundColor: dangerSurface }}>
                        <div className="space-y-3">
                          <Button label="Primary" size="large" type="primary" fullWidth />
                          <Button label="Primary" size="large" type="primary" fullWidth />
                          <Button label="Tertiary" size="large" variant="text" type="secondary" fullWidth />
                        </div>
                        <div className="mt-4 flex items-start gap-3 text-sm">
                          <span
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold"
                            style={{ color: dangerColor, border: `1px solid ${dangerColor}` }}
                          >
                            NO
                          </span>
                          <span className={theme.textSecondary}>
                            Don’t use multiple primary buttons on a page.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-6 lg:grid-cols-2">
                      <div className={`rounded-2xl border p-6 ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                        <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                          Primary
                        </div>
                        <p className={`mt-3 text-sm ${theme.textSecondary}`}>
                          The most important action to move forward in a flow, acknowledge and dismiss, or finish a task.
                        </p>
                      </div>
                      <div className={`rounded-2xl border p-6 ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                        <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                          Secondary + Tertiary
                        </div>
                        <p className={`mt-3 text-sm ${theme.textSecondary}`}>
                          Use secondary for alternatives to the primary action. Use tertiary for dismissive actions like cancel or skip.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
                  <div className={`text-2xl font-semibold ${theme.textPrimary}`}>Sizes</div>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className={`rounded-2xl border p-6 ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                      <div className="flex justify-center">
                        <Button label="Large" size="large" type="primary" />
                      </div>
                      <p className={`mt-4 text-sm ${theme.textSecondary}`}>
                        Large buttons move users forward in a flow. Use full width on mobile and auto width on desktop.
                      </p>
                    </div>
                    <div className={`rounded-2xl border p-6 ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                      <div className="flex justify-center">
                        <Button label="Small" size="small" type="secondary" />
                      </div>
                      <p className={`mt-4 text-sm ${theme.textSecondary}`}>
                        Small buttons are for compact inline actions and list items.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
                  <div className={`text-2xl font-semibold ${theme.textPrimary}`}>Icons</div>
                  <div className="space-y-4">
                    <div className="grid gap-6 lg:grid-cols-2">
                      <div className={`rounded-2xl border p-6 ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                        <ul className="space-y-3 text-sm">
                          {[
                            'Use icon right for actions.',
                            'Use icon left to support the message.',
                            'Use icons that best match the written content.',
                          ].map((text) => (
                            <li key={text} className="flex items-start gap-3">
                              <span
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold"
                                style={{ color: successColor, border: `1px solid ${successColor}` }}
                              >
                                OK
                              </span>
                              <span className={theme.textSecondary}>{text}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className={`rounded-2xl border p-6 ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                        <ul className="space-y-3 text-sm">
                          {[
                            'Don’t use icons for the sake of it.',
                            'Don’t place actions on the left or supporting icons on the right.',
                          ].map((text) => (
                            <li key={text} className="flex items-start gap-3">
                              <span
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold"
                                style={{ color: dangerColor, border: `1px solid ${dangerColor}` }}
                              >
                                NO
                              </span>
                              <span className={theme.textSecondary}>{text}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
                  <div className={`text-2xl font-semibold ${theme.textPrimary}`}>Content</div>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className={`rounded-2xl border p-6 ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                      <div className={`text-sm font-semibold ${theme.textPrimary}`}>Button copy should:</div>
                      <ul className={`mt-3 space-y-2 text-sm ${theme.textSecondary}`}>
                        <li>— start with a verb, like ‘Pay’ or ‘Send’</li>
                        <li>— be just a few words (ideally 1 or 2)</li>
                        <li>— describe the action clearly</li>
                        <li>— connect to the surrounding content</li>
                        <li>— avoid first-person pronouns (me, my, I)</li>
                        <li>— use sentence case and no full stop</li>
                      </ul>
                    </div>
                    <div
                      className="rounded-2xl border p-6"
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(1, 31, 229, 0.16)'
                          : 'rgba(1, 31, 229, 0.08)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                    >
                      <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                        Constraints for AI
                      </div>
                      <ul className={`mt-3 space-y-2 text-sm ${theme.textSecondary}`}>
                        <li>Do not introduce new colors, sizes, or shapes.</li>
                        <li>Use existing design tokens for color, radius, and spacing.</li>
                        <li>Keep one primary button per screen; never show two primaries.</li>
                        <li>Do not pair secondary with negative; use tertiary instead.</li>
                        <li>Do not place large buttons inside cards or list items.</li>
                        <li>Never truncate button text; allow wrapping.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
          </section>

        </div>
      ),
    },
    {
      title: 'Text button',
      description:
        'Text-only button variant with no background or padding, using semantic text-icon tokens.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-center gap-6">
                <Button
                  variant="text"
                  label="Button"
                  size="large"
                  type="primary"
                  showLeadingIcon
                  showTrailingIcon
                  leadingIcon={
                    <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                      <path
                        d="M5 12h12m0 0-4-4m4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2"
                      />
                    </svg>
                  }
                  trailingIcon={
                    <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                      <path
                        d="M5 12h12m0 0-4-4m4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2"
                      />
                    </svg>
                  }
                />
                <Button
                  variant="text"
                  label="Button"
                  size="large"
                  type="secondary"
                  showLeadingIcon
                  showTrailingIcon
                  leadingIcon={
                    <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                      <path
                        d="M5 12h12m0 0-4-4m4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2"
                      />
                    </svg>
                  }
                  trailingIcon={
                    <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                      <path
                        d="M5 12h12m0 0-4-4m4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2"
                      />
                    </svg>
                  }
                />
                <Button
                  variant="text"
                  label="Button"
                  size="large"
                  type="primary-danger"
                  showLeadingIcon
                  showTrailingIcon
                  leadingIcon={
                    <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                      <path
                        d="M5 12h12m0 0-4-4m4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2"
                      />
                    </svg>
                  }
                  trailingIcon={
                    <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                      <path
                        d="M5 12h12m0 0-4-4m4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="2"
                      />
                    </svg>
                  }
                />
                  </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Size
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextButtonSize(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textButtonSize}
                    >
                      <option value="small">Small</option>
                      <option value="large">Large</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Type
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextButtonType(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textButtonType}
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="primary-danger">Primary danger</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextButtonState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textButtonState}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>

                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Leading icon</span>
                    <input
                      checked={textButtonLeading}
                      onChange={(event) => setTextButtonLeading(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={textButtonTrailing}
                      onChange={(event) => setTextButtonTrailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col gap-6">
                  <Button
                    variant="text"
                    label="Button"
                    size={textButtonSize}
                    type={textButtonType}
                    state={textButtonState}
                    showLeadingIcon={textButtonLeading}
                    showTrailingIcon={textButtonTrailing}
                    leadingIcon={
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    }
                    trailingIcon={
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    }
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(textButtonCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {textButtonCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Icon button',
      description:
        'Icon-only button with equal width/height. Uses primary, secondary, and tertiary color tokens.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-center gap-6">
                <Button
                  variant="icon"
                  size="small"
                  type="primary"
                  icon={<Icon name="chevron_right_ltr" variant="line" />}
                />
                <Button
                  variant="icon"
                  size="medium"
                  type="secondary"
                  icon={<Icon name="coin_swap" variant="line" />}
                />
                <Button
                  variant="icon"
                  size="large"
                  type="tertiary"
                  icon={<Icon name="credit_card_edit" variant="line" />}
                />
                <Button
                  variant="icon"
                  size="large"
                  type="primary"
                  state="pressed"
                  icon={<Icon name="safe_01" variant="line" />}
                />
                <Button
                  variant="icon"
                  size="large"
                  type="secondary"
                  state="disabled"
                  icon={<Icon name="chevron_right_ltr" variant="line" />}
                  disabled
                />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Size
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setIconButtonSize(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={iconButtonSize}
                    >
                      <option value="small">Small</option>
                      <option value="medium">Medium</option>
                      <option value="large">Large</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Type
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setIconButtonType(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={iconButtonType}
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="tertiary">Tertiary</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setIconButtonState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={iconButtonState}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Icon
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setIconButtonIconName(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={iconButtonIconName}
                    >
                      {['chevron_right_ltr', 'coin_swap', 'credit_card_edit', 'safe_01'].map(
                        (name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col gap-6">
                  <Button
                    variant="icon"
                    size={iconButtonSize}
                    type={iconButtonType}
                    state={iconButtonState}
                    disabled={iconButtonState === 'disabled'}
                    icon={<Icon name={iconButtonIconName} variant="line" />}
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(iconButtonCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {iconButtonCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Button group',
      description:
        'Stacked or inline button sets with up to four buttons that can be toggled on/off.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="space-y-6">
                <ButtonGroup
                  layout="vertical"
                  primaryButtonProps={{
                    labelText: 'Button',
                    leadingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                    trailingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                  }}
                  secondaryButton1Props={{
                    labelText: 'Button',
                    leadingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                    trailingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                  }}
                  secondaryButton2Props={{
                    labelText: 'Button',
                    leadingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                    trailingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                  }}
                  textButtonProps={{
                    labelText: 'Button',
                    type: 'secondary',
                    leadingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                    trailingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                  }}
                />
                <ButtonGroup
                  layout="horizontal"
                  showTextButton={false}
                  primaryButtonProps={{ labelText: 'Button', style: { width: 220 } }}
                  secondaryButton1Props={{ labelText: 'Button', style: { width: 140 } }}
                />
                <ButtonGroup
                  layout="horizontal-fill"
                  showSecondaryButton2={false}
                  textButtonProps={{
                    labelText: 'Button',
                    type: 'secondary',
                    leadingIcon: (
                      <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
                        <path
                          d="M5 12h12m0 0-4-4m4 4-4 4"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                  }}
                />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Layout
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupLayout(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupLayout}
                    >
                      <option value="vertical">Vertical</option>
                      <option value="horizontal">Horizontal</option>
                      <option value="horizontal-fill">Horizontal fill</option>
                    </select>
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Primary button</span>
                    <input
                      checked={showGroupPrimary}
                      onChange={(event) => setShowGroupPrimary(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Secondary button 1</span>
                    <input
                      checked={showGroupSecondary1}
                      onChange={(event) => setShowGroupSecondary1(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Secondary button 2</span>
                    <input
                      checked={showGroupSecondary2}
                      onChange={(event) => setShowGroupSecondary2(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Text button</span>
                    <input
                      checked={showGroupText}
                      onChange={(event) => setShowGroupText(event.target.checked)}
                      type="checkbox"
                    />
                  </label>

                  <div className={`pt-2 text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                    Primary button
                  </div>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupPrimaryLabel(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupPrimaryLabel}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Type</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupPrimaryType(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupPrimaryType}
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="primary-danger">Primary danger</option>
                      <option value="secondary-danger">Secondary danger</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Size</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupPrimarySize(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupPrimarySize}
                    >
                      <option value="small">Small</option>
                      <option value="large">Large</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>State</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupPrimaryState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupPrimaryState}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  {showHorizontalWidths ? (
                    <label className="block space-y-2">
                      <span className={theme.textSecondary}>Width</span>
                      <input
                        className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                        onChange={(event) => setGroupPrimaryWidth(Number(event.target.value) || 0)}
                        style={{
                          backgroundColor: isDark
                            ? 'rgba(8, 8, 9, 0.7)'
                            : 'rgba(255, 255, 255, 0.9)',
                          borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        }}
                        type="number"
                        value={groupPrimaryWidth}
                      />
                    </label>
                  ) : null}
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Leading icon</span>
                    <input
                      checked={groupPrimaryLeading}
                      onChange={(event) => setGroupPrimaryLeading(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={groupPrimaryTrailing}
                      onChange={(event) => setGroupPrimaryTrailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>

                  <div className={`pt-2 text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                    Secondary button 1
                  </div>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupSecondary1Label(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupSecondary1Label}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Type</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupSecondary1Type(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupSecondary1Type}
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="primary-danger">Primary danger</option>
                      <option value="secondary-danger">Secondary danger</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Size</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupSecondary1Size(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupSecondary1Size}
                    >
                      <option value="small">Small</option>
                      <option value="large">Large</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>State</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupSecondary1State(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupSecondary1State}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  {showHorizontalWidths ? (
                    <label className="block space-y-2">
                      <span className={theme.textSecondary}>Width</span>
                      <input
                        className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                        onChange={(event) => setGroupSecondary1Width(Number(event.target.value) || 0)}
                        style={{
                          backgroundColor: isDark
                            ? 'rgba(8, 8, 9, 0.7)'
                            : 'rgba(255, 255, 255, 0.9)',
                          borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        }}
                        type="number"
                        value={groupSecondary1Width}
                      />
                    </label>
                  ) : null}
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Leading icon</span>
                    <input
                      checked={groupSecondary1Leading}
                      onChange={(event) => setGroupSecondary1Leading(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={groupSecondary1Trailing}
                      onChange={(event) => setGroupSecondary1Trailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>

                  <div className={`pt-2 text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                    Secondary button 2
                  </div>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupSecondary2Label(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupSecondary2Label}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Type</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupSecondary2Type(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupSecondary2Type}
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="primary-danger">Primary danger</option>
                      <option value="secondary-danger">Secondary danger</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Size</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupSecondary2Size(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupSecondary2Size}
                    >
                      <option value="small">Small</option>
                      <option value="large">Large</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>State</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupSecondary2State(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupSecondary2State}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  {showHorizontalWidths ? (
                    <label className="block space-y-2">
                      <span className={theme.textSecondary}>Width</span>
                      <input
                        className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                        onChange={(event) => setGroupSecondary2Width(Number(event.target.value) || 0)}
                        style={{
                          backgroundColor: isDark
                            ? 'rgba(8, 8, 9, 0.7)'
                            : 'rgba(255, 255, 255, 0.9)',
                          borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        }}
                        type="number"
                        value={groupSecondary2Width}
                      />
                    </label>
                  ) : null}
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Leading icon</span>
                    <input
                      checked={groupSecondary2Leading}
                      onChange={(event) => setGroupSecondary2Leading(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={groupSecondary2Trailing}
                      onChange={(event) => setGroupSecondary2Trailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>

                  <div className={`pt-2 text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                    Text button
                  </div>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupTextLabel(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupTextLabel}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Type</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupTextType(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupTextType}
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="primary-danger">Primary danger</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Size</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupTextSize(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupTextSize}
                    >
                      <option value="small">Small</option>
                      <option value="large">Large</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>State</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setGroupTextState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={groupTextState}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  {showHorizontalWidths ? (
                    <label className="block space-y-2">
                      <span className={theme.textSecondary}>Width</span>
                      <input
                        className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                        onChange={(event) => setGroupTextWidth(Number(event.target.value) || 0)}
                        style={{
                          backgroundColor: isDark
                            ? 'rgba(8, 8, 9, 0.7)'
                            : 'rgba(255, 255, 255, 0.9)',
                          borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        }}
                        type="number"
                        value={groupTextWidth}
                      />
                    </label>
                  ) : null}
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Leading icon</span>
                    <input
                      checked={groupTextLeading}
                      onChange={(event) => setGroupTextLeading(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={groupTextTrailing}
                      onChange={(event) => setGroupTextTrailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col gap-6">
                  <ButtonGroup
                    layout={groupLayout}
                    showPrimaryButton={showGroupPrimary}
                    showSecondaryButton1={showGroupSecondary1}
                    showSecondaryButton2={showGroupSecondary2}
                    showTextButton={showGroupText}
                    primaryButtonProps={{
                      labelText: groupPrimaryLabel,
                      size: groupPrimarySize,
                      type: groupPrimaryType,
                      state: groupPrimaryState,
                      showLeadingIcon: groupPrimaryLeading,
                      showTrailingIcon: groupPrimaryTrailing,
                      leadingIcon: groupPrimaryLeading ? groupArrowIcon : null,
                      trailingIcon: groupPrimaryTrailing ? groupArrowIcon : null,
                      style:
                        showHorizontalWidths && groupPrimaryWidth
                          ? { width: groupPrimaryWidth }
                          : undefined,
                    }}
                    secondaryButton1Props={{
                      labelText: groupSecondary1Label,
                      size: groupSecondary1Size,
                      type: groupSecondary1Type,
                      state: groupSecondary1State,
                      showLeadingIcon: groupSecondary1Leading,
                      showTrailingIcon: groupSecondary1Trailing,
                      leadingIcon: groupSecondary1Leading ? groupArrowIcon : null,
                      trailingIcon: groupSecondary1Trailing ? groupArrowIcon : null,
                      style:
                        showHorizontalWidths && groupSecondary1Width
                          ? { width: groupSecondary1Width }
                          : undefined,
                    }}
                    secondaryButton2Props={{
                      labelText: groupSecondary2Label,
                      size: groupSecondary2Size,
                      type: groupSecondary2Type,
                      state: groupSecondary2State,
                      showLeadingIcon: groupSecondary2Leading,
                      showTrailingIcon: groupSecondary2Trailing,
                      leadingIcon: groupSecondary2Leading ? groupArrowIcon : null,
                      trailingIcon: groupSecondary2Trailing ? groupArrowIcon : null,
                      style:
                        showHorizontalWidths && groupSecondary2Width
                          ? { width: groupSecondary2Width }
                          : undefined,
                    }}
                    textButtonProps={{
                      labelText: groupTextLabel,
                      size: groupTextSize,
                      type: groupTextType,
                      state: groupTextState,
                      showLeadingIcon: groupTextLeading,
                      showTrailingIcon: groupTextTrailing,
                      leadingIcon: groupTextLeading ? groupArrowIcon : null,
                      trailingIcon: groupTextTrailing ? groupArrowIcon : null,
                      style:
                        showHorizontalWidths && groupTextWidth ? { width: groupTextWidth } : undefined,
                    }}
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(buttonGroupCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {buttonGroupCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Badge',
      description:
        'Status and count indicators with small dot and large numeric variants.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-center gap-8">
                <div className="flex items-center gap-3">
                  <Badge size="small" />
                  <span className={`text-xs ${theme.textSecondary}`}>Small</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge size="small" showStroke />
                  <span className={`text-xs ${theme.textSecondary}`}>Small + Stroke</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge size="large" labelText="1" />
                  <span className={`text-xs ${theme.textSecondary}`}>Large</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge size="large" labelText="99" showStroke />
                  <span className={`text-xs ${theme.textSecondary}`}>Large + Stroke</span>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Size
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setBadgeSize(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={badgeSize}
                    >
                      <option value="small">Small</option>
                      <option value="large">Large</option>
                    </select>
                  </label>
                  {badgeSize === 'large' ? (
                    <label className="block space-y-2">
                      <span className={theme.textSecondary}>Label</span>
                      <input
                        className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                        onChange={(event) => setBadgeLabel(event.target.value)}
                        style={{
                          backgroundColor: isDark
                            ? 'rgba(8, 8, 9, 0.7)'
                            : 'rgba(255, 255, 255, 0.9)',
                          borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        }}
                        value={badgeLabel}
                      />
                    </label>
                  ) : null}
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Show stroke</span>
                    <input
                      checked={badgeStroke}
                      onChange={(event) => setBadgeStroke(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col items-start gap-6">
                  <Badge
                    size={badgeSize}
                    labelText={badgeSize === 'large' ? badgeLabel : undefined}
                    showStroke={badgeStroke}
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(badgeCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {badgeCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Menu item',
      description:
        'Single menu row with default, pressed, error, and disabled variants.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="space-y-4">
                <MenuItem labelText="Label" state="default" />
                <MenuItem labelText="Label" state="pressed" />
                <MenuItem labelText="Label" state="error" />
                <MenuItem labelText="Label" state="disabled" />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItemLabel(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItemLabel}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Count</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItemCount(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItemCount}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItemState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItemState}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="error">Error</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={menuItemTrailing}
                      onChange={(event) => setMenuItemTrailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col items-start gap-6">
                  <div style={{ width: '100%' }}>
                    <MenuItem
                      labelText={menuItemLabel}
                      state={menuItemState}
                      showTrailingIcon={menuItemTrailing}
                      count={menuItemCount}
                    />
                  </div>
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(menuItemCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {menuItemCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Menu',
      description:
        'Menu list built from menu items with shared variants and interactive pressed state.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <Menu
                items={[
                  { id: 'menu-1', labelText: 'Label', showTrailingIcon: true },
                  { id: 'menu-2', labelText: 'Label', showTrailingIcon: true },
                  { id: 'menu-3', labelText: 'Label', showTrailingIcon: true },
                ]}
                itemProps={{ state: 'default', enableInteraction: true }}
              />
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Count
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuCount(Number(event.target.value))}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuCount}
                    >
                      {[2, 3, 4, 5, 6, 7].map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                    Menu item 1
          </div>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem1Label(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem1Label}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Count</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem1Count(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem1Count}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Variant
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem1Variant(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem1Variant}
                    >
                      <option value="default">Default</option>
                      <option value="error">Error</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  {(menuItem1Variant === 'default' || menuItem1Variant === 'error') && (
                    <label className="flex items-center justify-between gap-2 text-sm">
                      <span className={theme.textSecondary}>Pressed</span>
                      <input
                        checked={menuItem1Pressed}
                        onChange={(event) => setMenuItem1Pressed(event.target.checked)}
                        type="checkbox"
                      />
                    </label>
                  )}
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={menuItem1Trailing}
                      onChange={(event) => setMenuItem1Trailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>

                  <div className={`pt-2 text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                    Menu item 2
                  </div>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem2Label(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem2Label}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Count</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem2Count(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem2Count}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Variant
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem2Variant(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem2Variant}
                    >
                      <option value="default">Default</option>
                      <option value="error">Error</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  {(menuItem2Variant === 'default' || menuItem2Variant === 'error') && (
                    <label className="flex items-center justify-between gap-2 text-sm">
                      <span className={theme.textSecondary}>Pressed</span>
                      <input
                        checked={menuItem2Pressed}
                        onChange={(event) => setMenuItem2Pressed(event.target.checked)}
                        type="checkbox"
                      />
                    </label>
                  )}
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={menuItem2Trailing}
                      onChange={(event) => setMenuItem2Trailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>

                  <div className={`pt-2 text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                    Menu item 3
                  </div>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem3Label(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem3Label}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Count</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem3Count(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem3Count}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Variant
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setMenuItem3Variant(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={menuItem3Variant}
                    >
                      <option value="default">Default</option>
                      <option value="error">Error</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  {(menuItem3Variant === 'default' || menuItem3Variant === 'error') && (
                    <label className="flex items-center justify-between gap-2 text-sm">
                      <span className={theme.textSecondary}>Pressed</span>
                      <input
                        checked={menuItem3Pressed}
                        onChange={(event) => setMenuItem3Pressed(event.target.checked)}
                        type="checkbox"
                      />
                    </label>
                  )}
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={menuItem3Trailing}
                      onChange={(event) => setMenuItem3Trailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Enable interaction</span>
                    <input
                      checked={menuInteraction}
                      onChange={(event) => setMenuInteraction(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col items-start gap-6">
                  <Menu
                    items={menuPreviewItems}
                    count={menuCount}
                    itemProps={{
                      enableInteraction: menuInteraction,
                    }}
                  />
          <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(menuCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
            </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {menuCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Text field',
      description:
        'Text field with label, optional supporting text, and embedded action.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-start gap-6">
                <TextField
                  labelText="Label"
                  showOptional
                  supportingText="Supporting text"
                  showLabelArea
                  showSupportingTextArea
                  state="enabled"
                  typingState="to-type"
                />
                </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextFieldLabel(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textFieldLabel}
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Show optional</span>
                    <input
                      checked={textFieldOptional}
                      onChange={(event) => setTextFieldOptional(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Supporting text</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextFieldSupportingText(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textFieldSupportingText}
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Show label area</span>
                    <input
                      checked={textFieldShowLabelArea}
                      onChange={(event) => setTextFieldShowLabelArea(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Show supporting text</span>
                    <input
                      checked={textFieldShowSupportingText}
                      onChange={(event) => setTextFieldShowSupportingText(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextFieldState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textFieldState}
                    >
                      <option value="enabled">Enabled</option>
                      <option value="error">Error</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Typing state
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextFieldTypingState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textFieldTypingState}
                    >
                      <option value="to-type">To type</option>
                      <option value="typing">Typing</option>
                      <option value="typed">Typed</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Prefix</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextFieldPrefix(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textFieldPrefix}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Hint text</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextFieldHint(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textFieldHint}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Entered text</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextFieldValue(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textFieldValue}
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Leading icon</span>
                    <input
                      checked={textFieldLeadingIcon}
                      onChange={(event) => setTextFieldLeadingIcon(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Trailing icon</span>
                    <input
                      checked={textFieldTrailingIcon}
                      onChange={(event) => setTextFieldTrailingIcon(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Action button</span>
                    <input
                      checked={textFieldActionButton}
                      onChange={(event) => setTextFieldActionButton(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Action label</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setTextFieldActionLabel(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={textFieldActionLabel}
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Action trailing icon</span>
                    <input
                      checked={textFieldActionTrailing}
                      onChange={(event) => setTextFieldActionTrailing(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Clear button</span>
                    <input
                      checked={textFieldClearButton}
                      onChange={(event) => setTextFieldClearButton(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
              </div>
                    </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col items-start gap-6">
                  <TextField
                    labelText={textFieldLabel}
                    showOptional={textFieldOptional}
                    supportingText={textFieldSupportingText}
                    showLabelArea={textFieldShowLabelArea}
                    showSupportingTextArea={textFieldShowSupportingText}
                    state={textFieldState}
                    typingState={textFieldTypingState}
                    prefixText={textFieldPrefix}
                    hintText={textFieldHint}
                    valueText={textFieldValue}
                    showLeadingIcon={textFieldLeadingIcon}
                    showTrailingIcon={textFieldTrailingIcon}
                    showActionButton={textFieldActionButton}
                    actionLabel={textFieldActionLabel}
                    showActionTrailingIcon={textFieldActionTrailing}
                    showClearButton={textFieldClearButton}
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(textFieldCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                  </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {textFieldCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Digit field',
      description:
        'Six-digit entry field with enabled, error, and disabled variants.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-start gap-6">
                <DigitField value="123456" state="enabled" typingState="typed" />
                <DigitField value="" state="error" typingState="to-type" />
                <DigitField value="12" state="disabled" typingState="typing" />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Length</span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setDigitFieldLength(Number(event.target.value))}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={digitFieldLength}
                    >
                      {[4, 5, 6].map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Value</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setDigitFieldValue(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={digitFieldValue}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setDigitFieldState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={digitFieldState}
                    >
                      <option value="enabled">Enabled</option>
                      <option value="error">Error</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Typing state
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setDigitFieldTypingState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={digitFieldTypingState}
                    >
                      <option value="to-type">To type</option>
                      <option value="typing">Typing</option>
                      <option value="typed">Typed</option>
                    </select>
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Enable interaction</span>
                    <input
                      checked={digitFieldInteraction}
                      onChange={(event) => setDigitFieldInteraction(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
          </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col items-start gap-6">
                  <DigitField
                    length={digitFieldLength}
                    value={digitFieldValue}
                    state={digitFieldState}
                    typingState={digitFieldTypingState}
                    enableInteraction={digitFieldInteraction}
                    onChange={setDigitFieldValue}
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(digitFieldCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {digitFieldCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Passcode',
      description:
        'Masked passcode dots with enabled, error, and disabled variants.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-start gap-6">
                <Passcode value="123456" state="enabled" typingState="typed" />
                <Passcode value="" state="error" typingState="to-type" />
                <Passcode value="12" state="disabled" typingState="typing" />
            </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={theme.textSecondary}>Value</span>
                    <input
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setPasscodeValue(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={passcodeValue}
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setPasscodeState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={passcodeState}
                    >
                      <option value="enabled">Enabled</option>
                      <option value="error">Error</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Typing state
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setPasscodeTypingState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={passcodeTypingState}
                    >
                      <option value="to-type">To type</option>
                      <option value="typing">Typing</option>
                      <option value="typed">Typed</option>
                    </select>
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Enable interaction</span>
                    <input
                      checked={passcodeInteraction}
                      onChange={(event) => setPasscodeInteraction(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col items-start gap-6">
                  <Passcode
                    value={passcodeValue}
                    state={passcodeState}
                    typingState={passcodeTypingState}
                    enableInteraction={passcodeInteraction}
                    onChange={setPasscodeValue}
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(passcodeCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {passcodeCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'Radio',
      description: 'Single-select radio with enabled and disabled states.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-center gap-6">
                <Radio selected state="enabled" />
                <Radio selected={false} state="enabled" />
                <Radio selected state="disabled" />
                <Radio selected={false} state="disabled" />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Selected</span>
                    <input
                      checked={radioSelected}
                      onChange={(event) => setRadioSelected(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setRadioState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={radioState}
                    >
                      <option value="enabled">Enabled</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>
                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Enable interaction</span>
                    <input
                      checked={radioInteraction}
                      onChange={(event) => setRadioInteraction(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col items-start gap-6">
                  <Radio
                    selected={radioSelected}
                    state={radioState}
                    enableInteraction={radioInteraction}
                    onChange={() => setRadioSelected(true)}
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(radioCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {radioCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ),
    },
    {
      title: 'FAB',
      description:
        'Floating action button (FAB) icon-only variant with token-driven color and size.',
      content: (
        <div className="space-y-10">
          <section className="space-y-6">
            <div
              className={`rounded-3xl border p-6 ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="flex flex-wrap items-center gap-4">
                <Button
                  variant="fab"
                  size="large"
                  type="primary"
                  icon={
                    <Icon
                      name="chevron_right_ltr"
                      variant="line"
                      size={24}
                      color="button/primary/text-on"
                    />
                  }
                />
                <Button
                  variant="fab"
                  size="large"
                  type="secondary"
                  icon={
                    <Icon
                      name="coin_swap"
                      variant="line"
                      size={24}
                      color="button/secondary/text-on"
                    />
                  }
                />
                <Button
                  variant="fab"
                  size="small"
                  type="primary-danger"
                  icon={
                    <Icon
                      name="credit_card_edit"
                      variant="line"
                      size={24}
                      color="button/danger primary/text-on"
                    />
                  }
                />
                <Button
                  variant="fab"
                  size="small"
                  type="secondary-danger"
                  icon={
                    <Icon
                      name="safe_01"
                      variant="line"
                      size={24}
                      color="button/danger secondary/text-on"
                    />
                  }
                />
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Size
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setFabSize(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={fabSize}
                    >
                      <option value="small">Small</option>
                      <option value="large">Large</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Type
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setFabType(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={fabType}
                    >
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="primary-danger">Primary danger</option>
                      <option value="secondary-danger">Secondary danger</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      State
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setFabState(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={fabState}
                    >
                      <option value="default">Default</option>
                      <option value="pressed">Pressed</option>
                      <option value="disabled">Disabled</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                      Icon
                    </span>
                    <select
                      className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                      onChange={(event) => setFabIconName(event.target.value)}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                      }}
                      value={fabIconName}
                    >
                      {['chevron_right_ltr', 'coin_swap', 'credit_card_edit', 'safe_01'].map(
                        (name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ),
                      )}
                    </select>
                  </label>

                  <label className="flex items-center justify-between gap-2 text-sm">
                    <span className={theme.textSecondary}>Loading</span>
                    <input
                      checked={fabLoading}
                      onChange={(event) => setFabLoading(event.target.checked)}
                      type="checkbox"
                    />
                  </label>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col gap-6">
                  <Button
                    variant="fab"
                    size={fabSize}
                    type={fabType}
                    state={fabState}
                    loading={fabLoading}
                    icon={
                      <Icon
                        name={fabIconName}
                        variant="line"
                        size={24}
                        color={fabIconColor}
                      />
                    }
                  />
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Copy code</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(fabCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {fabCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Configurable properties
            </h2>
            <div
              className={`rounded-2xl border ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="grid grid-cols-[1fr_1fr_1.5fr] border-b border-dashed border-slate-300/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                <div>Property</div>
                <div>Default</div>
                <div>Configurable values</div>
              </div>
              <div className="divide-y divide-dashed divide-slate-300/40">
                {[
                  ['Variant', 'FAB', 'FAB'],
                  ['Size', 'Large', 'Small, Large'],
                  [
                    'Type',
                    'Primary',
                    'Primary, Secondary, Primary danger, Secondary danger',
                  ],
                  ['Icon', 'chevron_right_ltr', 'any icon'],
                  ['Loading', 'false', 'true, false'],
                ].map(([property, value, options]) => (
                  <div
                    key={property}
                    className="grid grid-cols-[1fr_1fr_1.5fr] px-5 py-3"
                  >
                    <div className={`text-sm ${theme.textPrimary}`}>{property}</div>
                    <div className={`text-sm ${theme.textSecondary}`}>{value}</div>
                    <div className={`text-sm ${theme.textSecondary}`}>{options}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Layout & tokens
            </h2>
            <div className="grid gap-4 lg:grid-cols-2">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                  Layout constraints
                </div>
                <ul className={`mt-3 space-y-2 text-sm ${theme.textSecondary}`}>
                  <li>Width/height: square (large 56px, small 40px).</li>
                  <li>Padding: none, icon centered.</li>
                  <li>Corner radius: 999 (fully rounded).</li>
                  <li>Icon size: 24x24.</li>
                </ul>
              </div>
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                  Tokens (Primary / Default)
                </div>
                <ul className={`mt-3 space-y-2 text-sm ${theme.textSecondary}`}>
                  <li>Background: button/primary/bg-default</li>
                  <li>Icon color: button/primary/text-on</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      ),
    },
  ]

  const activeComponentSection =
    componentSections.find((section) => section.title === activeComponent) || {
      title: activeComponent,
      description: 'Specs for this component are coming soon.',
      content: (
        <div
          className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
          style={theme.surfaceStyle}
        >
          <div className={`text-sm ${theme.textSecondary}`}>
            No documentation yet for this component.
          </div>
        </div>
      ),
    }

  const showComponentTabs =
    activeView === 'component' && (activeComponentSection.title === 'Button' || activeComponentSection.title === 'Text field')

  // Only these components have functional tabs for now as per request
  const renderComponentContent = () => {
    if (!showComponentTabs) return activeComponentSection.content

    const isButton = activeComponentSection.title === 'Button'

    if (activeComponentTab === 'component-overview') {
      return (
        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Overview
            </h2>
            <div
              className={`rounded-3xl border p-12 ${theme.surfaceClass}`}
              style={{
                ...theme.surfaceStyle,
                backgroundImage: isDark
                  ? 'radial-gradient(circle at top right, rgba(65, 97, 255, 0.1), transparent)'
                  : 'radial-gradient(circle at top right, rgba(65, 97, 255, 0.05), transparent)',
              }}
            >
              <div className="flex flex-col items-center justify-center gap-8 py-10">
                {isButton ? (
                  <Button label="Make payment" size="large" type="primary" />
                ) : (
                  <TextField 
                    labelText="Email address" 
                    hintText="e.g. name@example.com" 
                    state="enabled" 
                    typingState="to-type"
                    showLabelArea
                  />
                )}
                <p className={`max-w-md text-center text-lg ${theme.textSecondary}`}>
                  {isButton 
                    ? 'Buttons are used to initialize an action, either in the background or as part of a flow.' 
                    : 'Text fields allow users to enter, edit, and select text in a UI. They typically appear in forms and dialogs.'}
                </p>
              </div>
            </div>

            <div className="grid gap-12 py-8 lg:grid-cols-2">
            <div className="space-y-4">
                <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>
                  When to use
                </h3>
                <ul className={`list-inside list-disc space-y-2 text-base ${theme.textSecondary}`}>
                  {isButton ? (
                    <>
                      <li>When the user needs to perform an action.</li>
                      <li>To initiate a new flow or confirm something.</li>
                      <li>For high-priority tasks like "Save" or "Next".</li>
                    </>
                  ) : (
                    <>
                      <li>To collect user data or information.</li>
                      <li>In forms, search bars, and chat interfaces.</li>
                      <li>When user input is required to proceed.</li>
                    </>
                  )}
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>
                  Don't use
                </h3>
                <ul className={`list-inside list-disc space-y-2 text-base ${theme.textSecondary}`}>
                  {isButton ? (
                    <>
                      <li>When you want to link to other pages (use a link).</li>
                      <li>For hierarchical navigation (use navigation options).</li>
                      <li>When the action is purely informational.</li>
                    </>
                  ) : (
                    <>
                      <li>When users need to select from a predefined list (use Select or Radio).</li>
                      <li>For long-form content (use a Textarea instead).</li>
                      <li>When the input is only for viewing, not editing.</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </section>
        </div>
      )
    }

    if (activeComponentTab === 'component-specs') {
      return (
        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Specifications
            </h2>
            <div className="grid gap-6 lg:grid-cols-2">
              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <h3 className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                  Layout constraints
                </h3>
                <ul className={`mt-4 space-y-2 text-sm ${theme.textSecondary}`}>
                  {isButton ? (
                    <>
                      <li>Minimum width: 64px</li>
                      <li>Height: Large 56px, Small 40px</li>
                      <li>Corner radius: radius-xl (16px)</li>
                    </>
                  ) : (
                    <>
                      <li>Height: 56px (Standard)</li>
                      <li>Corner radius: radius-xl (16px)</li>
                      <li>Minimum width: 120px</li>
                    </>
                  )}
                </ul>
              </div>
              <div
                className={`rounded-2xl border p-6 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <h3 className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                  Tokens
                </h3>
                <ul className={`mt-4 space-y-2 text-sm ${theme.textSecondary}`}>
                  {isButton ? (
                    <>
                      <li>Primary: button/primary/bg-default</li>
                      <li>Text: button/primary/text-on</li>
                      <li>Radius: primitives/radius/xl</li>
                    </>
                  ) : (
                    <>
                      <li>Background: primitives/oxfordBlue/100 (enabled)</li>
                      <li>Text: primitives/oxfordBlue/900</li>
                      <li>Border: primitives/oxfordBlue/200</li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <div
              className={`rounded-2xl border ${theme.surfaceClass}`}
              style={theme.surfaceStyle}
            >
              <div className="grid grid-cols-[1fr_1fr_1.5fr] border-b border-dashed border-slate-300/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                <div>Property</div>
                <div>Default</div>
                <div>Configurable values</div>
              </div>
              <div className="divide-y divide-dashed divide-slate-300/40">
                {(isButton ? [
                  ['Size', 'Large', 'Small, Large'],
                  ['Type', 'Primary', 'Primary, Secondary, Primary danger, Secondary danger'],
                  ['State', 'Default', 'Default, Pressed, Disabled, Loading'],
                  ['Leading Icon', 'Optional', 'Boolean'],
                  ['Trailing Icon', 'Optional', 'Boolean'],
                ] : [
                  ['Label', 'Optional', 'String'],
                  ['State', 'Enabled', 'Enabled, Error, Disabled'],
                  ['Typing state', 'To type', 'To type, Typing, Typed'],
                  ['Leading Icon', 'Optional', 'Boolean'],
                  ['Action button', 'Optional', 'Boolean'],
                ]).map(([property, value, options]) => (
                  <div
                    key={property}
                    className="grid grid-cols-[1fr_1fr_1.5fr] px-5 py-3"
                  >
                    <div className={`text-sm ${theme.textPrimary}`}>{property}</div>
                    <div className={`text-sm ${theme.textSecondary}`}>{value}</div>
                    <div className={`text-sm ${theme.textSecondary}`}>{options}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )
    }

    if (activeComponentTab === 'component-guidelines') {
      return (
        <div className="space-y-16 pb-24">
          <section className="space-y-10">
            <div className="space-y-4">
              <h2 className={`text-3xl font-bold ${theme.textPrimary}`}>
                Guidelines
              </h2>
              <p className={`text-lg max-w-3xl ${theme.textSecondary}`}>
                {isButton 
                  ? "A button's visual prominence should directly correlate with its importance in the user journey."
                  : "Text fields should be clearly labeled and provide helpful feedback to guide the user."}
              </p>
            </div>
            
            {isButton ? (
              <div className="grid gap-12 lg:grid-cols-2">
                {/* Types Section */}
                <div className="space-y-8">
                  <div className="space-y-3">
                    <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>Types</h3>
                    <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                      Two types: <strong>default</strong> and <strong>negative</strong>, designed to emphasize the nature of the action. Default is the standard style used for most actions.
                    </p>
                  </div>
                  <div 
                    className="p-8 rounded-2xl border flex items-center justify-center gap-12"
                    style={{
                      ...theme.surfaceStyle,
                      padding: '32px',
                    }}
                  >
                    <div className="flex flex-col items-center gap-4">
                      <Button label="Default" type="primary" size="small" />
                      <span className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">Standard action</span>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                      <Button label="Negative" type="primary-danger" size="small" />
                      <span className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">Destructive action</span>
                    </div>
                  </div>
                </div>

                {/* Priorities Section */}
                <div className="space-y-8">
                  <div className="space-y-3">
                    <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>Priorities</h3>
                    <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                      Priorities set a visual hierarchy helping important buttons take precedence. Only one primary button should be visible at a time.
                    </p>
                  </div>
                  <div 
                    className="p-8 rounded-2xl border flex flex-wrap items-center justify-center gap-12"
                    style={{
                      ...theme.surfaceStyle,
                      padding: '32px',
                    }}
                  >
                    <div className="flex flex-col items-center gap-4">
                      <Button label="Primary" type="primary" size="small" />
                      <span className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">Main focus</span>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                      <Button label="Secondary" type="secondary" size="small" />
                      <span className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">Supporting action</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-12 lg:grid-cols-1">
                <div className="space-y-8">
                  <div className="space-y-3">
                    <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>Labels and Hints</h3>
                    <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                      Always use a clear, descriptive label. Hint text (placeholders) should provide an example of the expected input format.
                    </p>
                  </div>
                  <div 
                    className="p-10 rounded-2xl border"
                    style={{
                      ...theme.surfaceStyle,
                      padding: '40px',
                    }}
                  >
                    <div className="max-w-xl mx-auto">
                      <TextField 
                        labelText="Phone number" 
                        hintText="e.g. +971 50 123 4567" 
                        showLabelArea 
                        state="enabled" 
                        typingState="to-type"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Shared States Section - Vertical List */}
            <div className="space-y-8">
              <div className="space-y-3">
                <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>States</h3>
                <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                  {isButton 
                    ? "Detailed breakdown of button states across different types and sizes to ensure consistent interaction feedback."
                    : "Text fields use distinct states to communicate their status and guide the user through the input process."}
                </p>
              </div>
              <div 
                className="px-6 py-10 rounded-2xl border"
                style={{
                  ...theme.surfaceStyle,
                  padding: '40px 24px',
                }}
              >
                <div className="flex flex-col gap-12 w-full">
                  {isButton ? (
                    <div className="space-y-16">
                      {/* Primary & Primary Danger Rows */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                        {/* Primary Column */}
                        <div className="space-y-6">
                          <h4 className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Primary</h4>
                          <div className="flex flex-col gap-8">
                            <div className="flex flex-wrap items-center gap-4">
                              <Button label="Button" type="primary" size="large" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="primary" size="large" state="pressed" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="primary" size="large" state="disabled" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              
                            </div>
                            <div className="flex flex-wrap items-center gap-4">
                              <Button label="Button" type="primary" size="small" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="primary" size="small" state="pressed" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="primary" size="small" state="disabled" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                             
                            </div>
                          </div>
                        </div>

                        {/* Primary Danger Column */}
                        <div className="space-y-6">
                          <h4 className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Primary Danger</h4>
                          <div className="flex flex-col gap-8">
                            <div className="flex flex-wrap items-center gap-4">
                              <Button label="Button" type="primary-danger" size="large" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="primary-danger" size="large" state="pressed" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="primary-danger" size="large" state="disabled" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                            
                            </div>
                            <div className="flex flex-wrap items-center gap-4">
                              <Button label="Button" type="primary-danger" size="small" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="primary-danger" size="small" state="pressed" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="primary-danger" size="small" state="disabled" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Secondary & Secondary Danger Rows */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 pt-12 border-t border-slate-800/20">
                        {/* Secondary Column */}
                        <div className="space-y-6">
                          <h4 className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Secondary</h4>
                          <div className="flex flex-col gap-8">
                            <div className="flex flex-wrap items-center gap-4">
                              <Button label="Button" type="secondary" size="large" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="secondary" size="large" state="pressed" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="secondary" size="large" state="disabled" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              
                            </div>
                            <div className="flex flex-wrap items-center gap-4">
                              <Button label="Button" type="secondary" size="small" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="secondary" size="small" state="pressed" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="secondary" size="small" state="disabled" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              </div>
                          </div>
                        </div>

                        {/* Secondary Danger Column */}
                        <div className="space-y-6">
                          <h4 className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Secondary Danger</h4>
                          <div className="flex flex-col gap-8">
                            <div className="flex flex-wrap items-center gap-4">
                              <Button label="Button" type="secondary-danger" size="large" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="secondary-danger" size="large" state="pressed" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="secondary-danger" size="large" state="disabled" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                             
                            </div>
                            <div className="flex flex-wrap items-center gap-4">
                              <Button label="Button" type="secondary-danger" size="small" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="secondary-danger" size="small" state="pressed" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              <Button label="Button" type="secondary-danger" size="small" state="disabled" showLeadingIcon leadingIcon={<Icon name="chevron_right_ltr" variant="line" />} showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                              
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-12">
                      <div className="space-y-4">
                        <h4 className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Enabled State</h4>
                        <TextField labelText="Username" hintText="Enter your username" showLabelArea state="enabled" typingState="to-type" />
                      </div>
                      <div className="space-y-4 pt-6 border-t border-slate-800/20">
                        <h4 className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Focused / Typing</h4>
                        <TextField labelText="Email" showLabelArea state="enabled" typingState="typing" valueText="hello@botim" />
                      </div>
                      <div className="space-y-4 pt-6 border-t border-slate-800/20">
                        <h4 className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Error State</h4>
                        <TextField labelText="Password" showLabelArea state="error" typingState="typed" valueText="123" supportingText="Password is too short" showSupportingTextArea />
                      </div>
                      <div className="space-y-4 pt-6 border-t border-slate-800/20">
                        <h4 className={`text-xs font-bold uppercase tracking-widest ${theme.textMuted}`}>Disabled State</h4>
                        <TextField labelText="Account ID" showLabelArea state="disabled" typingState="typed" valueText="AC-12345-XYZ" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-2">
              <div className="space-y-6">
                <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>Visual Content</h3>
                <div className="space-y-4">
                  <div 
                    className={`p-6 rounded-2xl border`}
                    style={{
                      ...theme.surfaceStyle,
                      padding: '24px',
                    }}
                  >
                    <h4 className={`text-sm font-bold mb-3 ${theme.textPrimary}`}>Use icons intentionally</h4>
                    <p className={`text-sm ${theme.textSecondary} mb-4`}>
                      {isButton 
                        ? "Icons should support the text, not replace it (except in icon-only variants). Use right arrows for forward progress."
                        : "Leading icons help identify the input type (e.g. a search icon for a search field). Trailing icons can provide actions like 'clear' or 'show password'."}
                    </p>
                    {isButton ? (
                      <Button label="Next Step" type="primary" size="small" showTrailingIcon trailingIcon={<Icon name="chevron_right_ltr" variant="line" />} />
                    ) : (
                      <TextField 
                        labelText="Search" 
                        showLeadingIcon 
                        showClearButton
                        state="enabled" 
                        typingState="typing"
                        valueText="Current search"
                      />
                    )}
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className={`text-xl font-semibold ${theme.textPrimary}`}>Labeling</h3>
                <div className="space-y-4">
                  <div 
                    className={`p-6 rounded-2xl border`}
                    style={{
                      ...theme.surfaceStyle,
                      padding: '24px',
                    }}
                  >
                    <h4 className={`text-sm font-bold mb-3 ${theme.textPrimary}`}>Keep it concise</h4>
                    <p className={`text-sm ${theme.textSecondary} mb-4`}>
                      {isButton 
                        ? 'Use active verbs like "Add", "Create", or "Save". Avoid long phrases or full sentences.'
                        : 'Labels should be 1-2 words. Use sentence case. Do not include a colon at the end.'}
                    </p>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-500 text-xs font-bold">
                        ✓ {isButton ? 'Save changes' : 'Full name'}
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-500 text-xs font-bold">
                        ✗ {isButton ? 'I want to save this' : 'Please enter your full name here'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8 pt-10 border-t border-slate-800/40">
              <div className="space-y-2">
                <h3 className={`text-2xl font-bold ${theme.textPrimary}`}>AI Design Constraints</h3>
                <p className={`text-sm ${theme.textSecondary}`}>Automated rules for generating UI components via LLM/AI.</p>
              </div>
              <div 
                className={`rounded-3xl border p-10 relative overflow-hidden`}
                style={{ 
                  backgroundColor: isDark ? 'rgba(65, 97, 255, 0.03)' : botim.primary[50],
                  borderColor: isDark ? 'rgba(65, 97, 255, 0.2)' : botim.primary[100] 
                }}
              >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Icon name="dev" variant="line" size={120} color="currentColor" />
                </div>
                <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2 relative z-10">
                  <li className="flex gap-4">
                    <span 
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor: isDark ? 'rgba(65, 97, 255, 0.2)' : botim.primary[100],
                        color: isDark ? botim.primary[400] : botim.primary[600]
                      }}
                    >1</span>
                    <div className="space-y-1">
                      <span className={`block font-bold ${theme.textPrimary}`}>Color Compliance</span>
                      <span className={`text-sm ${theme.textSecondary}`}>Never hardcode hex values. Use semantic tokens like <code>{isButton ? 'button/primary/bg-default' : 'background/neutral/primary'}</code>.</span>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span 
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor: isDark ? 'rgba(65, 97, 255, 0.2)' : botim.primary[100],
                        color: isDark ? botim.primary[400] : botim.primary[600]
                      }}
                    >2</span>
                    <div className="space-y-1">
                      <span className={`block font-bold ${theme.textPrimary}`}>Label Casing</span>
                      <span className={`text-sm ${theme.textSecondary}`}>Always use Sentence case. Never use ALL CAPS or Title Case unless it's a specific brand name.</span>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span 
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor: isDark ? 'rgba(65, 97, 255, 0.2)' : botim.primary[100],
                        color: isDark ? botim.primary[400] : botim.primary[600]
                      }}
                    >3</span>
                    <div className="space-y-1">
                      <span className={`block font-bold ${theme.textPrimary}`}>Visual Feedback</span>
                      <span className={`text-sm ${theme.textSecondary}`}>{isButton ? 'Ideal button length is 1-2 words. Max 3 words for secondary actions.' : 'Text fields must clearly distinguish between focus, typing, and error states.'}</span>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span 
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor: isDark ? 'rgba(65, 97, 255, 0.2)' : botim.primary[100],
                        color: isDark ? botim.primary[400] : botim.primary[600]
                      }}
                    >4</span>
                    <div className="space-y-1">
                      <span className={`block font-bold ${theme.textPrimary}`}>Layout Spacing</span>
                      <span className={`text-sm ${theme.textSecondary}`}>{isButton ? 'Limit to one primary button per logical screen or card grouping.' : 'Maintain a 24px vertical gap between text fields in forms.'}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      )
    }

    if (activeComponentTab === 'component-playground') {
      return (
        <div className="space-y-12">
          <section className="space-y-6">
            <h2 className={`text-2xl font-semibold ${theme.textPrimary}`}>
              Playground
            </h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div
                className={`rounded-2xl border p-5 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="space-y-4 text-sm">
                  {isButton ? (
                    <>
                      <label className="block space-y-2">
                        <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                          Size
                        </span>
                        <select
                          className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                          onChange={(event) => setButtonSize(event.target.value)}
                          style={{
                            backgroundColor: isDark
                              ? 'rgba(8, 8, 9, 0.7)'
                              : 'rgba(255, 255, 255, 0.9)',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                          }}
                          value={buttonSize}
                        >
                          <option value="small">Small</option>
                     
                          <option value="large">Large</option>
                        </select>
                      </label>

                      <label className="block space-y-2">
                        <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                          Type
                        </span>
                        <select
                          className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                          onChange={(event) => setButtonType(event.target.value)}
                          style={{
                            backgroundColor: isDark
                              ? 'rgba(8, 8, 9, 0.7)'
                              : 'rgba(255, 255, 255, 0.9)',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                          }}
                          value={buttonType}
                        >
                          <option value="primary">Primary</option>
                          <option value="secondary">Secondary</option>
                          <option value="primary-danger">Primary danger</option>
                          <option value="secondary-danger">Secondary danger</option>
                        </select>
                      </label>

                      <label className="block space-y-2">
                        <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                          State
                        </span>
                        <select
                          className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                          onChange={(event) => setButtonState(event.target.value)}
                          style={{
                            backgroundColor: isDark
                              ? 'rgba(8, 8, 9, 0.7)'
                              : 'rgba(255, 255, 255, 0.9)',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                          }}
                          value={buttonState}
                        >
                          <option value="default">Default</option>
                          <option value="pressed">Pressed</option>
                          <option value="disabled">Disabled</option>
                        </select>
                      </label>

                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Loading</span>
                        <input
                          checked={buttonLoading}
                          onChange={(event) => setButtonLoading(event.target.checked)}
                          type="checkbox"
                        />
                      </label>

                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Leading Icon</span>
                        <input
                          checked={buttonLeading}
                          onChange={(event) => setButtonLeading(event.target.checked)}
                          type="checkbox"
                        />
                      </label>

                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Trailing Icon</span>
                        <input
                          checked={buttonTrailing}
                          onChange={(event) => setButtonTrailing(event.target.checked)}
                          type="checkbox"
                        />
                      </label>
                    </>
                  ) : (
                    <>
                      <label className="block space-y-2">
                        <span className={theme.textSecondary}>Label</span>
                        <input
                          className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                          onChange={(event) => setTextFieldLabel(event.target.value)}
                          style={{
                            backgroundColor: isDark
                              ? 'rgba(8, 8, 9, 0.7)'
                              : 'rgba(255, 255, 255, 0.9)',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                          }}
                          value={textFieldLabel}
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Show optional</span>
                        <input
                          checked={textFieldOptional}
                          onChange={(event) => setTextFieldOptional(event.target.checked)}
                          type="checkbox"
                        />
                      </label>
                      <label className="block space-y-2">
                        <span className={theme.textSecondary}>Supporting text</span>
                        <input
                          className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                          onChange={(event) => setTextFieldSupportingText(event.target.value)}
                          style={{
                            backgroundColor: isDark
                              ? 'rgba(8, 8, 9, 0.7)'
                              : 'rgba(255, 255, 255, 0.9)',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                          }}
                          value={textFieldSupportingText}
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Show label area</span>
                        <input
                          checked={textFieldShowLabelArea}
                          onChange={(event) => setTextFieldShowLabelArea(event.target.checked)}
                          type="checkbox"
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Show supporting text</span>
                        <input
                          checked={textFieldShowSupportingText}
                          onChange={(event) => setTextFieldShowSupportingText(event.target.checked)}
                          type="checkbox"
                        />
                      </label>
                      <label className="block space-y-2">
                        <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                          State
                        </span>
                        <select
                          className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                          onChange={(event) => setTextFieldState(event.target.value)}
                          style={{
                            backgroundColor: isDark
                              ? 'rgba(8, 8, 9, 0.7)'
                              : 'rgba(255, 255, 255, 0.9)',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                          }}
                          value={textFieldState}
                        >
                          <option value="enabled">Enabled</option>
                          <option value="error">Error</option>
                          <option value="disabled">Disabled</option>
                        </select>
                      </label>
                      <label className="block space-y-2">
                        <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}>
                          Typing state
                        </span>
                        <select
                          className={`w-full rounded-xl border px-3 py-2 text-sm ${theme.textSecondary}`}
                          onChange={(event) => setTextFieldTypingState(event.target.value)}
                          style={{
                            backgroundColor: isDark
                              ? 'rgba(8, 8, 9, 0.7)'
                              : 'rgba(255, 255, 255, 0.9)',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                          }}
                          value={textFieldTypingState}
                        >
                          <option value="to-type">To type</option>
                          <option value="typing">Typing</option>
                          <option value="typed">Typed</option>
                        </select>
                      </label>
                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Leading icon</span>
                        <input
                          checked={textFieldLeadingIcon}
                          onChange={(event) => setTextFieldLeadingIcon(event.target.checked)}
                          type="checkbox"
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Action button</span>
                        <input
                          checked={textFieldActionButton}
                          onChange={(event) => setTextFieldActionButton(event.target.checked)}
                          type="checkbox"
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 text-sm">
                        <span className={theme.textSecondary}>Clear button</span>
                        <input
                          checked={textFieldClearButton}
                          onChange={(event) => setTextFieldClearButton(event.target.checked)}
                          type="checkbox"
                        />
                      </label>
                    </>
                  )}
      </div>
              </div>

              <div
                className={`rounded-2xl border p-12 ${theme.surfaceClass}`}
                style={theme.surfaceStyle}
              >
                <div className="flex flex-col items-center gap-10">
                  {isButton ? (
                    <Button
                      label="Button"
                      size={buttonSize}
                      type={buttonType}
                      state={buttonState}
                      loading={buttonLoading}
                      showLeadingIcon={buttonLeading}
                      showTrailingIcon={buttonTrailing}
                      leadingIcon={
                        <Icon
                          name="chevron_right_ltr"
                          variant="line"
                          size={buttonSize === 'small' ? 16 : 20}
                          color="currentColor"
                        />
                      }
                      trailingIcon={
                        <Icon
                          name="chevron_right_ltr"
                          variant="line"
                          size={buttonSize === 'small' ? 16 : 20}
                          color="currentColor"
                        />
                      }
                    />
                  ) : (
                    <TextField
                      labelText={textFieldLabel}
                      showOptional={textFieldOptional}
                      supportingText={textFieldSupportingText}
                      showLabelArea={textFieldShowLabelArea}
                      showSupportingTextArea={textFieldShowSupportingText}
                      state={textFieldState}
                      typingState={textFieldTypingState}
                      prefixText={textFieldPrefix}
                      hintText={textFieldHint}
                      valueText={textFieldValue}
                      showLeadingIcon={textFieldLeadingIcon}
                      showTrailingIcon={textFieldTrailingIcon}
                      showActionButton={textFieldActionButton}
                      actionLabel={textFieldActionLabel}
                      showActionTrailingIcon={textFieldActionTrailing}
                      showClearButton={textFieldClearButton}
                    />
                  )}
                  <div className="w-full max-w-2xl">
                    <div
                      className={`flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] ${theme.textMuted}`}
                    >
                      <span>Code Snippet</span>
                      <button
                        className={`rounded-full border px-3 py-1 text-[10px] transition ${theme.buttonClass}`}
                        onClick={() => {
                          if (navigator?.clipboard?.writeText) {
                            navigator.clipboard.writeText(isButton ? buttonCodeSample : textFieldCodeSample)
                          }
                        }}
                        style={theme.buttonStyle}
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                    <pre
                      className={`mt-3 rounded-xl border p-4 text-xs ${theme.textSecondary}`}
                      style={{
                        backgroundColor: isDark
                          ? 'rgba(8, 8, 9, 0.7)'
                          : 'rgba(255, 255, 255, 0.9)',
                        borderColor: isDark ? botim.neutral[700] : botim.primary[200],
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {isButton ? buttonCodeSample : textFieldCodeSample}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </div>
      )
    }

    return null
  }

  const activeFoundationSection =
    foundationSections.find((section) => section.title === activeFoundation) ||
    foundationSections[0]

  const componentTabs = [
    { id: 'component-overview', label: 'Overview' },
    { id: 'component-specs', label: 'Specs' },
    { id: 'component-guidelines', label: 'Guidelines' },
    { id: 'component-playground', label: 'Playground' },
  ]

  const leftNavItems = [
    { id: 'search', label: 'Search', icon: 'search' },
    { id: 'home', label: 'Home', icon: 'home_05' },
    { id: 'get-started', label: 'Get started', icon: 'expand_02' },
    { id: 'develop', label: 'Develop', icon: 'dev' },
    { id: 'foundations', label: 'Foundations', icon: 'shield_star', flyout: 'foundations' },
    { id: 'styles', label: 'Styles', icon: 'paint', flyout: 'styles' },
    { id: 'components', label: 'Components', icon: 'plus_circle', flyout: 'components' },
  ]

  return (
    <ThemeProvider value={themeView}>
      <div className={`min-h-screen ${theme.pageClass} flex`} style={theme.pageStyle}>
        {/* Left Navigation Rail */}
        <aside
          className="fixed left-0 top-0 z-50 flex h-screen w-[88px] flex-col items-center gap-4 border-r py-8 backdrop-blur"
          style={{
            backgroundColor: isDark ? botim.neutral[900] : botim.primary[50],
            borderColor: isDark ? botim.neutral[800] : botim.primary[200],
          }}
        >
          <div className="mb-2">
            <button 
              onClick={() => {
                setActiveView('home')
              }}
              className="p-2 rounded-2xl hover:bg-slate-800/10 transition-colors"
            >
              <img
                alt="Botim logo"
                className="h-8 w-8"
                src={themeView === 'dark' ? botimMainDark : botimMainLight}
              />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-3 overflow-y-auto w-full px-2">
            {leftNavItems.map((item) => (
              <div key={item.id} className="group relative flex flex-col items-center gap-1 w-full">
                <button
                  className={`flex h-12 w-full items-center justify-center rounded-2xl transition-all duration-200 ${
                    (activeView === 'foundation' && item.id === 'foundations') ||
                    (activeView === 'style' && item.id === 'styles') ||
                    (activeView === 'component' && item.id === 'components') ||
                    (activeView === 'home' && item.id === 'home') ||
                    (activeView === 'develop' && item.id === 'develop')
                      ? 'text-white shadow-lg'
                      : isDark ? 'text-[#CAC4D0] hover:bg-white/5' : 'text-[#49454F] hover:bg-white'
                  }`}
                  style={{
                    backgroundColor: (activeView === 'foundation' && item.id === 'foundations') ||
                    (activeView === 'style' && item.id === 'styles') ||
                    (activeView === 'component' && item.id === 'components') ||
                    (activeView === 'home' && item.id === 'home') ||
                    (activeView === 'develop' && item.id === 'develop')
                      ? botim.primary[600]
                      : 'transparent'
                  }}
                  onClick={() => {
                    if (item.id === 'foundations') {
                      setActiveView('foundation')
                      setActiveFoundation('Layout')
                    } else if (item.id === 'styles') {
                      setActiveView('style')
                      setActiveFoundation('Colors')
                    } else if (item.id === 'components') {
                      setActiveView('component')
                    } else if (item.id === 'home') {
                      setActiveView('home')
                    } else if (item.id === 'develop') {
                      setActiveView('develop')
                    }
                  }}
                  type="button"
                >
                  <Icon 
                    name={item.icon} 
                    variant="line" 
                    size={24} 
                    color="currentColor" 
                  />
                </button>
                <span 
                  className={`text-[11px] font-medium leading-none transition-colors`}
                  style={{
                    color: (activeView === 'foundation' && item.id === 'foundations') ||
                    (activeView === 'style' && item.id === 'styles') ||
                    (activeView === 'component' && item.id === 'components') ||
                    (activeView === 'home' && item.id === 'home')
                      ? isDark ? botim.primary[400] : botim.primary[600]
                      : isDark ? '#CAC4D0' : '#49454F'
                  }}
                >
                  {item.label}
                </span>

                {/* Flyout Menus - Material Style */}
                {item.flyout ? (
                  <div 
                    className="invisible fixed left-[88px] top-0 ml-2 w-72 rounded-r-[28px] border-y border-r py-6 text-sm opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:opacity-100 z-50 h-[100vh]"
                    style={{
                      backgroundColor: isDark ? botim.neutral[900] : botim.primary[50],
                      borderColor: isDark ? botim.neutral[800] : botim.primary[200],
                      color: isDark ? '#CAC4D0' : botim.neutral[900],
                    }}
                  >
                    <div className="px-6 mb-6">
                      <div 
                        className="rounded-full px-6 py-3 text-sm font-medium flex items-center justify-between"
                        style={{
                          backgroundColor: isDark ? '#49454F' : botim.primary[100],
                          color: isDark ? '#EADDFF' : botim.primary[900],
                        }}
                      >
                        <span>{item.label} overview</span>
                      </div>
                    </div>
                    
                    <nav className="max-h-[calc(100vh-120px)] space-y-1 overflow-y-auto px-3 custom-scrollbar">
                      {item.flyout === 'foundations' ? (
                        ['Layout', 'Content design', 'Design tokens', 'Code connect', 'Spacing', 'Radius', 'Grid', 'Shadows'].map((foundation) => (
                          <div
                            key={foundation}
                            className={`cursor-pointer rounded-full px-6 py-3 font-medium transition-all ${
                              activeView === 'foundation' && foundation === activeFoundation
                                ? 'shadow-sm'
                                : ''
                            }`}
                            style={{
                              backgroundColor: activeView === 'foundation' && foundation === activeFoundation
                                ? isDark ? '#49454F' : botim.primary[100]
                                : 'transparent',
                              color: activeView === 'foundation' && foundation === activeFoundation
                                ? isDark ? '#EADDFF' : botim.primary[900]
                                : isDark ? '#CAC4D0' : botim.neutral[600],
                            }}
                            onClick={() => {
                              setActiveView('foundation')
                              setActiveFoundation(foundation)
                            }}
                          >
                            {foundation}
                          </div>
                        ))
                      ) : item.flyout === 'styles' ? (
                        ['Colors', 'Typography', 'Icons', 'Logos', 'Illustration', 'Motion'].map((style) => (
                          <div
                            key={style}
                            className={`cursor-pointer rounded-full px-6 py-3 font-medium transition-all ${
                              (activeView === 'style' || activeView === 'foundation') && style === activeFoundation
                                ? 'shadow-sm'
                                : ''
                            }`}
                            style={{
                              backgroundColor: (activeView === 'style' || activeView === 'foundation') && style === activeFoundation
                                ? isDark ? '#49454F' : botim.primary[100]
                                : 'transparent',
                              color: (activeView === 'style' || activeView === 'foundation') && style === activeFoundation
                                ? isDark ? '#EADDFF' : botim.primary[900]
                                : isDark ? '#CAC4D0' : botim.neutral[600],
                            }}
                            onClick={() => {
                              setActiveView('style')
                              setActiveFoundation(style)
                            }}
                          >
                            {style}
                          </div>
                        ))
                      ) : (
                        components.map((comp) => (
                          <div
                            key={comp}
                            className={`cursor-pointer rounded-full px-6 py-3 font-medium transition-all ${
                              activeView === 'component' && activeComponent === comp
                                ? 'shadow-sm'
                                : ''
                            }`}
                            style={{
                              backgroundColor: activeView === 'component' && activeComponent === comp
                                ? isDark ? '#49454F' : botim.primary[100]
                                : 'transparent',
                              color: activeView === 'component' && activeComponent === comp
                                ? isDark ? '#EADDFF' : botim.primary[900]
                                : isDark ? '#CAC4D0' : botim.neutral[600],
                            }}
                            onClick={() => {
                              setActiveView('component')
                              setActiveComponent(comp)
                            }}
                          >
                            {comp}
                          </div>
                        ))
                      )}
                    </nav>
                  </div>
                ) : null}
            </div>
            ))}
          </div>

          <div className="mt-auto flex flex-col items-center">
            <button
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 ${
                isDark ? '' : 'shadow-md'
              }`}
              style={{
                borderColor: isDark ? '#49454F' : botim.primary[200],
                backgroundColor: isDark ? '#1C1B1F' : botim.primary[100],
                color: isDark ? '#D0BCFF' : botim.primary[900]
              }}
              onClick={() => setThemeView(themeView === 'dark' ? 'light' : 'dark')}
              type="button"
            >
              <Icon
                name={themeView === 'dark' ? 'sun' : 'moon_01'}
                variant="line"
                size={24}
                color="currentColor"
              />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="ml-[88px] flex-1">
          {activeView === 'home' ? (
            <div className="flex flex-col min-h-screen">
              <div 
                className={`w-full px-12 py-32 relative overflow-hidden`}
                style={{
                  backgroundColor: isDark ? botim.neutral[900] : botim.primary[50],
                  borderBottom: `1px solid ${isDark ? botim.neutral[800] : botim.primary[200]}`
                }}
              >
                <div className="max-w-7xl mx-auto relative z-10">
                  <div className="max-w-3xl space-y-8">
                    <div 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                      style={{
                        backgroundColor: isDark ? 'rgba(65, 97, 255, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                        borderColor: isDark ? 'rgba(65, 97, 255, 0.2)' : botim.primary[200],
                        color: isDark ? botim.primary[400] : botim.primary[600]
                      }}
                    >
                      <Icon name="shield_star" variant="line" size={16} color="currentColor" />
                      <span className="text-xs font-bold uppercase tracking-widest">Nova 1.0 • Official Design System</span>
                    </div>
                    <h1 className={`text-8xl font-bold tracking-tighter ${theme.textPrimary}`}>
                      Nova <span style={{ color: botim.primary[600] }}>Design</span>
                    </h1>
                    <p className={`text-2xl leading-relaxed ${theme.textSecondary}`}>
                      Nova 1 is Botim's source of truth for design and dev for building world-class mobile experiences.
                    </p>
                    <div className="flex gap-4 pt-4">
                      <button 
                        onClick={() => {
                          setActiveView('component')
                          setActiveComponent('Button')
                        }}
                        className="px-8 py-4 rounded-2xl font-bold text-white shadow-xl hover:scale-105 transition-all"
                        style={{ backgroundColor: botim.primary[600] }}
                      >
                        Browse Components
                      </button>
                      <button 
                        onClick={() => {
                          setActiveView('foundation')
                          setActiveFoundation('Layout')
                        }}
                        className={`px-8 py-4 rounded-2xl font-bold border transition-all hover:bg-white/5 ${theme.textPrimary}`}
                        style={{ borderColor: isDark ? botim.neutral[700] : botim.primary[200] }}
                      >
                        Explore Foundations
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full translate-y-1/2" />
              </div>

              <div className="max-w-7xl mx-auto w-full px-12 py-24 space-y-32">
                {/* System Pillars */}
                <div className="grid gap-12 md:grid-cols-3">
                  {[
                    { title: 'AI Optimized', icon: 'dev', desc: 'Every component is documented with strict logical constraints for seamless AI UI generation.' },
                    { title: 'Mobile First', icon: 'expand_02', desc: 'Engineered specifically for the next generation of Botim apps on phone and foldable devices.' },
                    { title: 'Token Driven', icon: 'paint', desc: 'A robust semantic token architecture ensures perfect dark mode support and brand flexibility.' }
                  ].map(pillar => (
                    <div key={pillar.title} className="space-y-6 group">
                      <div 
                        className="w-16 h-16 rounded-3xl flex items-center justify-center border transition-all group-hover:scale-110 group-hover:rotate-3"
                        style={{ 
                          backgroundColor: isDark ? botim.neutral[800] : botim.primary[50],
                          borderColor: isDark ? botim.neutral[700] : botim.primary[100]
                        }}
                      >
                        <Icon name={pillar.icon} variant="line" size={32} color={botim.primary[600]} />
                      </div>
                      <h3 className={`text-2xl font-bold ${theme.textPrimary}`}>{pillar.title}</h3>
                      <p className={`text-lg leading-relaxed ${theme.textSecondary}`}>{pillar.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Getting Started Section */}
                <div 
                  className="rounded-[48px] border p-16 relative overflow-hidden"
                  style={{
                    backgroundColor: isDark ? botim.neutral[800] : '#ffffff',
                    borderColor: isDark ? botim.neutral[700] : botim.primary[200]
                  }}
                >
                  <div className="relative z-10 max-w-2xl space-y-8">
                    <h2 className={`text-5xl font-bold tracking-tight ${theme.textPrimary}`}>Ready to build?</h2>
                    <p className={`text-xl leading-relaxed ${theme.textSecondary}`}>
                      Whether you're a designer in Figma or a developer in code, Nova provides the tools and rules to create world-class experiences.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className={`p-6 rounded-3xl border ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                        <h4 className={`font-bold mb-2 ${theme.textPrimary}`}>Figma Workspace</h4>
                        <p className={`text-sm ${theme.textSecondary} mb-4`}>Access the latest components and styles in our official Figma library.</p>
                        <a href="#" className="text-blue-500 font-bold text-sm">Open Library →</a>
                      </div>
                      <div className={`p-6 rounded-3xl border ${theme.surfaceClass}`} style={theme.surfaceStyle}>
                        <h4 className={`font-bold mb-2 ${theme.textPrimary}`}>Code Connect</h4>
                        <p className={`text-sm ${theme.textSecondary} mb-4`}>Sync Figma properties directly to React props using our CLI tool.</p>
                        <a href="#" className="text-blue-500 font-bold text-sm">Read Docs →</a>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Icon name="dev" variant="line" size={400} color="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          ) : activeView === 'component' && (activeComponentSection.title === 'Button' || activeComponentSection.title === 'Text field') ? (
            <div className="flex flex-col min-h-screen">
              {/* Massive Header */}
              <div 
                className={`w-full px-12 pt-20 relative overflow-hidden`}
                style={{
                  backgroundColor: isDark ? botim.neutral[900] : botim.primary[50],
                  borderBottom: `1px solid ${isDark ? botim.neutral[800] : botim.primary[200]}`
                }}
              >
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-between gap-12 relative z-10">
                  <div className="space-y-6 max-w-2xl mb-20">
                    <h1 className={`text-7xl font-bold tracking-tight ${theme.textPrimary}`}>
                      {activeComponentSection.title}s
                    </h1>
                    <p className={`text-2xl leading-relaxed ${theme.textSecondary}`}>
                      {activeComponentSection.title === 'Button' 
                        ? 'Buttons prompt most actions in a UI' 
                        : 'Text fields allow users to enter and edit text'}
                    </p>
                  </div>

                  {/* Visual Preview Image */}
                  <div 
                    className={`hidden lg:flex w-[540px] items-end justify-center relative self-stretch h-full overflow-hidden`}
                  >
                    {activeComponentSection.title === 'Button' ? (
                      <div className="rounded-t-3xl overflow-hidden shadow-2xl border border-b-0"
                        style={{
                          backgroundColor: isDark ? botim.neutral[800] : '#ffffff',
                          borderColor: isDark ? botim.neutral[700] : botim.primary[200]
                        }}
                      >
                        <img 
                          src={newUserGold} 
                          alt="Button illustration" 
                          className="h-[480px] w-auto block object-contain object-bottom"
                        />
                      </div>
                    ) : (
                      <div className="flex gap-6 items-end w-full justify-center">
                        <div className="rounded-t-3xl overflow-hidden shadow-2xl border border-b-0"
                          style={{ 
                            backgroundColor: isDark ? botim.neutral[800] : '#ffffff',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200] 
                          }}
                        >
                          <img 
                            src={sheetImg} 
                            alt="Input sample 1" 
                            className="h-[480px] w-auto block object-contain object-bottom"
                          />
                        </div>
                        <div className="rounded-t-3xl overflow-hidden shadow-2xl border border-b-0"
                          style={{ 
                            backgroundColor: isDark ? botim.neutral[800] : '#ffffff',
                            borderColor: isDark ? botim.neutral[700] : botim.primary[200] 
                          }}
                        >
                          <img 
                            src={sheet1Img} 
                            alt="Input sample 2" 
                            className="h-[480px] w-auto block object-contain object-bottom"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Decorative gradients */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />
              </div>

              {/* Sticky Tabs Bar */}
              <div 
                className={`sticky top-0 z-40 border-b backdrop-blur-md`}
                style={{ 
                  backgroundColor: isDark ? `${botim.neutral[900]}cc` : 'rgba(255, 255, 255, 0.8)',
                  borderColor: isDark ? botim.neutral[800] : botim.primary[200] 
                }}
              >
                <div className="max-w-7xl mx-auto px-12 h-16 flex items-center">
                  <nav className="flex items-center gap-8 w-full h-full">
                    {componentTabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveComponentTab(tab.id)}
                        className={`relative flex h-full items-center text-sm font-bold transition-all duration-200 ${
                          activeComponentTab === tab.id
                            ? isDark ? 'text-white' : 'text-blue-600'
                            : isDark ? 'text-[#CAC4D0] hover:text-white' : 'text-[#49454F] hover:text-[#080809]'
                        }`}
                      >
                        {tab.label}
                        {activeComponentTab === tab.id && (
                          <div 
                            className="absolute bottom-0 left-0 right-0 h-1 rounded-t-full"
                            style={{ backgroundColor: isDark ? 'white' : botim.primary[600] }}
                          />
                        )}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>

              {/* Page Content */}
              <div className="max-w-7xl mx-auto w-full px-12 py-16">
                <div className="w-full">
                  {renderComponentContent()}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto px-12 py-12">
              <div className="mb-12 space-y-4">
                <h1 className={`text-5xl font-bold tracking-tight ${theme.textPrimary}`}>
                  {activeView === 'component' ? activeComponent : activeFoundation}
              </h1>
                <p className={`text-xl ${theme.textSecondary}`}>
                  {activeView === 'component' ? activeComponentSection.description : activeFoundationSection.description}
              </p>
            </div>
              {activeView === 'component' ? activeComponentSection.content : activeFoundationSection.content}
            </div>
          )}
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
