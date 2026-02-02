import figma from '@figma/code-connect';
import { Chips } from './Chips';

figma.connect(Chips, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=25964-14731&m=dev', {
  props: {},
  render: (props) => {
    return <Chips />;
  },
});
