import figma from '@figma/code-connect';
import { Toast } from './Toast';

figma.connect(Toast, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=30055-15485&t=mizohuFbKDITepO1-4', {
  props: {},
  render: (props) => {
    return <Toast />;
  },
});
