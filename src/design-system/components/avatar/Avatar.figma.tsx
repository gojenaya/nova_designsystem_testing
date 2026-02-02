import figma from '@figma/code-connect';
import { Avatar } from './Avatar';

figma.connect(Avatar, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=25722-7972&t=mizohuFbKDITepO1-4', {
  props: {},
  render: (props) => {
    return <Avatar />;
  },
});
