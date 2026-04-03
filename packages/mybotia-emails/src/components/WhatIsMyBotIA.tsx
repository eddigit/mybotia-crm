import { type I18n } from '@lingui/core';
import { MainText } from 'src/components/MainText';
import { SubTitle } from 'src/components/SubTitle';

type WhatIsMyBotIAProps = {
  i18n: I18n;
};

export const WhatIsMyBotIA = ({ i18n }: WhatIsMyBotIAProps) => {
  return (
    <>
      <SubTitle value={i18n._('What is MyBotIA?')} />
      <MainText>
        {i18n._(
          "It's a CRM, a software to help businesses manage their customer data and relationships efficiently.",
        )}
      </MainText>
    </>
  );
};
