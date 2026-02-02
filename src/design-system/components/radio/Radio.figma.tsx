import figma from '@figma/code-connect';
import { Radio } from './Radio';

figma.connect(Radio, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=25143-1286&m=dev', {
  props: {},
  render: (props) => {
    return <Radio />;
  },
});
