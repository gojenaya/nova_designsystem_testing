import figma from '@figma/code-connect';
import { AppLogo } from './AppLogo';

figma.connect(
  AppLogo,
  'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=15428-7772&t=mizohuFbKDITepO1-4',
  {
    props: {},
    render: () => {
      return <AppLogo />;
    },
  }
);
