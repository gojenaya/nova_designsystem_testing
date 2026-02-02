import React from 'react';
import figma from '@figma/code-connect';
import TextField from './TextField';

figma.connect(
  TextField,
  'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=26689-14395&m=dev',
  {
    props: {
      supportingTextArea:figma.nestedProps('Supporting text area', 
        {supportingText: figma.string('Supporting text'),
      }),
      state: figma.enum('State', {
        Enabled: 'enabled',
        Error: 'error',
        Disabled: 'disabled',
      }),
      typingState: figma.enum('Typing state', {
        'To type': 'to-type',
        Typing: 'typing',
        Typed: 'typed',
      }),
      showLabelArea: figma.boolean('Show label area'),
      showSupportingTextArea: figma.boolean('Show supporting text area'),
      labelArea: figma.nestedProps('Label area', {
        labelText: figma.string('Label text'),
        showOptional: figma.boolean('Show optional'),}),
      TextfieldBase:figma.nestedProps('Text field base', {
          showActionButton: figma.boolean('Show text button'),
          prefixText: figma.string('Prefix text'),
          hintText: figma.string('Hint text'),
          valueText: figma.string('Value text'),
          showTrailingIcon: figma.boolean('Show trailing icon'),
        }),
  
    },
    example: (props) => 
        <TextField
          {...props}
          labelText={props.labelArea.labelText}
          showOptional={props.labelArea.showOptional}
          supportingText={props.supportingTextArea.supportingText}
          showSupportingTextArea={props.supportingTextArea.showSupportingTextArea}
          showLeadingIcon={props.TextfieldBase.showLeadingIcon} 
          showActionButton={props.TextfieldBase.showActionButton}
          prefixText={props.TextfieldBase.prefixText}
          hintText={props.TextfieldBase.hintText}
        />
  }
);
