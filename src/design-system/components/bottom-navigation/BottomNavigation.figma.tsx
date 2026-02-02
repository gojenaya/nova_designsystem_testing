import figma from '@figma/code-connect';
import { BottomNavigation } from './BottomNavigation';

figma.connect(BottomNavigation, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=25781-19777&m=dev', {
  props: {},
  render: (props) => {
    return <BottomNavigation />;
  },
});
