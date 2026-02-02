import React from 'react';
import { useTheme } from '../../theme/ThemeContext';

import botimMainLight from '../../../assets/logos/botim_main_light.svg';
import botimMainDark from '../../../assets/logos/botim_main_dark.svg';
import botimPayLight from '../../../assets/logos/botim_pay_light.svg';
import botimPayDark from '../../../assets/logos/botim_pay_dark.svg';
import botimMoneyLight from '../../../assets/logos/botim_money_light.svg';
import botimMoneyDark from '../../../assets/logos/botim_money_dark.svg';
import botimInvestLight from '../../../assets/logos/botim_invest_light.svg';
import botimInvestDark from '../../../assets/logos/botim_invest_dark.svg';
import botimCreditLight from '../../../assets/logos/botim_credit_light.svg';
import botimCreditDark from '../../../assets/logos/botim_credit_dark.svg';

const LOGO_MAP = {
  main: { light: botimMainLight, dark: botimMainDark },
  pay: { light: botimPayLight, dark: botimPayDark },
  money: { light: botimMoneyLight, dark: botimMoneyDark },
  invest: { light: botimInvestLight, dark: botimInvestDark },
  credit: { light: botimCreditLight, dark: botimCreditDark },
};

export const Logo = ({ type = 'main', height = 24, className = '' }) => {
  const theme = useTheme();
  const isDark = theme === 'dark';
  const logo = LOGO_MAP[type] || LOGO_MAP.main;
  const src = isDark ? logo.dark : logo.light;

  return (
    <img 
      src={src} 
      alt={`Botim ${type} logo`} 
      style={{ height: `${height}px` }} 
      className={className} 
    />
  );
};

export default Logo;
