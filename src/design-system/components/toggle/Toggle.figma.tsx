import figma from '@figma/code-connect';
import { Toggle } from './Toggle';

figma.connect(Toggle, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=25143-1932&m=dev', {
  props: {},
  render: (props) => {
    return <Toggle />;
  },
});
