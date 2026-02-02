import figma from '@figma/code-connect';
import { List } from './List';

figma.connect(List, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=30055-17680&t=mizohuFbKDITepO1-4', {
  props: {},
  render: (props) => {
    return <List />;
  },
});
