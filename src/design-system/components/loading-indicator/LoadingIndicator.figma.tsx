import figma from '@figma/code-connect';
import { LoadingIndicator } from './LoadingIndicator';

figma.connect(LoadingIndicator, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=30055-16501&t=mizohuFbKDITepO1-4', {
  props: {},
  render: (props) => {
    return <LoadingIndicator />;
  },
});
