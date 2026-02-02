import React from "react"
import Button from "./Button"
import figma from "@figma/code-connect"


figma.connect(
  Button,
  "https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-Model?node-id=4984-99747&m=dev",
  {
    props: {
      variant: "default",
      labelText: figma.string("Label text"),
      showLeadingIcon: figma.boolean("Show leading icon"),
      showTrailingIcon: figma.boolean("Show trailing icon"),
      size: figma.enum("Size", {
        Small: "small",
        Large: "large",
      }),
      type: figma.enum("Type", {
        Primary: "primary",
        Secondary: "secondary",
        "Primary danger": "primary-danger",
        "Secondary danger": "secondary-danger",
      }),
      state: figma.enum("State", {
        Default: "default",
        Pressed: "pressed",
        Disabled: "disabled",
      }),
      
      loading: figma.boolean("Loading"),
    },
    example: (props) => <Button {...props} />,
  },
)

figma.connect(
  Button,
  "https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-Model?node-id=180-60546&m=dev",
  {
    props: {
      variant: "fab",
      icon: figma.instance("Icon"),
      size: figma.enum("Size", {
        Small: "small",
        Large: "large",
      }),
      type: figma.enum("Type", {
        Primary: "primary",
        Secondary: "secondary",
        "Primary danger": "primary-danger",
        "Secondary danger": "secondary-danger",
      }),
      state: figma.enum("State", {
        Default: "default",
        Pressed: "pressed",
        Disabled: "disabled",
      }),
      loading: figma.boolean("Loading"),
    },
  
  example: (props) => <Button {...props} />,
},
)

figma.connect(
  Button,
  "https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=1735-837&m=dev",
  {
    props: {
      variant: "text",
      labelText: figma.string("Label text"),
      showLeadingIcon: figma.boolean("Show leading icon"),
      showTrailingIcon: figma.boolean("Show trailing icon"),
      size: figma.enum("Size", {
        Small: "small",
        Large: "large",
      }),
      type: figma.enum("Type", {
        Primary: "primary",
        Secondary: "secondary",
        "Primary danger": "primary-danger",
        "Secondary danger": "secondary-danger",
      }),
    },
  },
)

figma.connect(
  Button,
  "https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=1191-9731&m=dev",
  {
    props: {
      variant: "icon",
    },
  },
)