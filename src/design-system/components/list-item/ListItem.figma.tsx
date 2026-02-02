import figma from '@figma/code-connect';
import { ListItem } from './ListItem';

figma.connect(ListItem, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=30055-17399&t=mizohuFbKDITepO1-4', {
  props: {},
  render: (props) => {
    return <ListItem />;
  },
});
