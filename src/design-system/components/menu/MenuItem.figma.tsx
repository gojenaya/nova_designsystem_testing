import figma from '@figma/code-connect';
import { MenuItem } from './MenuItem';

figma.connect(MenuItem, 'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=1951-2523&m=dev', {
  props: {},
  render: (props) => {
    return <MenuItem />;
  },
});
