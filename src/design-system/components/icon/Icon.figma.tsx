import Icon from './Icon'
import figma from '@figma/code-connect/react'

figma.connect(
  Icon,
  'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-Model?node-id=30025-86970&t=evJZKaoKPPSOhGjS-4',
  {
    props: {
      name: figma.string('Name'),
      variant: figma.enum('Variant', {
        Line: 'line',
        Solid: 'solid',
      }),
     
    },
    example: (props) => <Icon {...props}  />,
  },
)
