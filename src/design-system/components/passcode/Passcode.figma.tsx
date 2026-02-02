import figma from '@figma/code-connect';
import { Passcode } from './Passcode';

figma.connect(Passcode, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=27431-28319&m=dev', {
  props: {},
  render: (props) => {
    return <Passcode />;
  },
});
