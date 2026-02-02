import figma from '@figma/code-connect';
import { TopNavigation } from './TopNavigation';

figma.connect(TopNavigation, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=26007-6450&t=mizohuFbKDITepO1-4', {
  props: {},
  render: (props) => {
    return <TopNavigation />;
  },
});
