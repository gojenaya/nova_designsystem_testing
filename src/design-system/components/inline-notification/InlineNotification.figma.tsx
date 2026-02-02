import figma from '@figma/code-connect';
import { InlineNotification } from './InlineNotification';

figma.connect(InlineNotification, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=30055-15466&t=mizohuFbKDITepO1-4', {
  props: {},
  render: (props) => {
    return <InlineNotification />;
  },
});
