import figma from '@figma/code-connect';
import { BrandingLogo } from './BrandingLogo';

figma.connect(
  BrandingLogo,
  'https://www.figma.com/design/xUKmsZzIZc1OCW5yfQuwR6/Nova-Design-System---Figma-Workshop-only?node-id=15429-15631&t=mizohuFbKDITepO1-4',
  {
    props: {
      type: figma.enum('Type', {
        'Botim Pay': 'Botim Pay',
        'Botim Credit': 'Botim Credit',
        'Botim Invest': 'Botim Invest',
        'Botim Main': 'Botim Main',
        'Botiim Money': 'Botim Money',
      }),
    },
    render: ({ type }) => {
      return <BrandingLogo type={type} />;
    },
  }
);
