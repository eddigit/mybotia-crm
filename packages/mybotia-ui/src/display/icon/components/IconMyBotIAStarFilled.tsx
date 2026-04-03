import { useContext } from 'react';

import IconMyBotIAStarFilledRaw from '@assets/icons/mybotia-star-filled.svg?react';
import { type IconComponentProps } from '@ui/display/icon/types/IconComponent';
import { ThemeContext } from '@ui/theme-constants';

type IconMyBotIAStarFilledProps = Pick<IconComponentProps, 'size' | 'stroke'>;

export const IconMyBotIAStarFilled = (props: IconMyBotIAStarFilledProps) => {
  const { theme } = useContext(ThemeContext);
  const size = props.size ?? 24;
  const stroke = props.stroke ?? theme.icon.stroke.md;

  return (
    <IconMyBotIAStarFilledRaw height={size} width={size} strokeWidth={stroke} />
  );
};
