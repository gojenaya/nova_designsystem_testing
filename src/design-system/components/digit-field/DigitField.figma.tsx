import figma from '@figma/code-connect';
import { DigitField } from './DigitField';

figma.connect(DigitField, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=27412-27452&t=mizohuFbKDITepO1-4', {
  props: {},
  render: (props) => {
    return <DigitField />;
  },
});
