import Button from '../button/Button.jsx'

const LAYOUT_ALIASES = {
  Vertical: 'vertical',
  Horizontal: 'horizontal',
  'Horizontal Fill': 'horizontal-fill',
}

const DEFAULT_PRIMARY = {
  variant: 'default',
  size: 'large',
  type: 'primary',
  state: 'default',
  labelText: 'Button',
  showLeadingIcon: true,
  showTrailingIcon: true,
}

const DEFAULT_SECONDARY = {
  variant: 'default',
  size: 'large',
  type: 'secondary',
  state: 'default',
  labelText: 'Button',
  showLeadingIcon: true,
  showTrailingIcon: true,
}

const DEFAULT_TEXT = {
  variant: 'text',
  size: 'large',
  type: 'secondary',
  state: 'default',
  labelText: 'Button',
  showLeadingIcon: true,
  showTrailingIcon: true,
}

export default function ButtonGroup({
  layout = 'vertical',
  showPrimaryButton = true,
  showSecondaryButton1 = true,
  showSecondaryButton2 = true,
  showTextButton = true,
  primaryButtonProps = {},
  secondaryButton1Props = {},
  secondaryButton2Props = {},
  textButtonProps = {},
}) {
  const normalizedLayout = LAYOUT_ALIASES[layout] || layout
  const isVertical = normalizedLayout === 'vertical'
  const isHorizontalFill = normalizedLayout === 'horizontal-fill'
  const direction = isVertical ? 'column' : 'row'
  const gap = isVertical ? 16 : 12

  const buttons = []
  if (showPrimaryButton) {
    buttons.push({
      key: 'primary',
      props: { ...DEFAULT_PRIMARY, ...primaryButtonProps },
    })
  }
  if (showSecondaryButton1) {
    buttons.push({
      key: 'secondary-1',
      props: { ...DEFAULT_SECONDARY, ...secondaryButton1Props },
    })
  }
  if (showSecondaryButton2) {
    buttons.push({
      key: 'secondary-2',
      props: { ...DEFAULT_SECONDARY, ...secondaryButton2Props },
    })
  }
  if (showTextButton) {
    buttons.push({
      key: 'text',
      props: { ...DEFAULT_TEXT, ...textButtonProps },
    })
  }

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 8,
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: direction,
          gap,
          alignItems: isVertical ? 'stretch' : 'center',
          justifyContent: isVertical ? 'flex-start' : 'center',
          padding: '8px 20px',
        }}
      >
        {buttons.map((button) => {
          const buttonElement = <Button {...button.props} />
          const isText = button.props.variant === 'text'
          const wrappedText =
            isVertical && isText ? (
              <div
                style={{
                  width: '100%',
                  padding: '12px 20px',
                  borderRadius: 32,
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                {buttonElement}
              </div>
            ) : (
              buttonElement
            )

          if (isHorizontalFill) {
            return (
              <div key={button.key} style={{ flex: 1, display: 'flex' }}>
                {isText ? (
                  <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                    {buttonElement}
                  </div>
                ) : (
                  <Button {...button.props} fullWidth />
                )}
              </div>
            )
          }

          if (isVertical && !isText) {
            return (
              <div key={button.key} style={{ width: '100%' }}>
                <Button {...button.props} fullWidth />
              </div>
            )
          }

          return <div key={button.key}>{wrappedText}</div>
        })}
      </div>
    </div>
  )
}
