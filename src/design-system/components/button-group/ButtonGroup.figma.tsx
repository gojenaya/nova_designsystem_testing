import figma from '@figma/code-connect';
import ButtonGroup from './ButtonGroup';

figma.connect(ButtonGroup, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=2326-5835&m=dev', {
  props: {},
  render: (props) => {
    return <ButtonGroup />;
  },
});