import { changeLanguage } from '@shared/lib/i18n/i18n';
import { Icon, IconType } from '@shared/ui';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export const Header: React.FC = () => {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'ru');
  const { t } = useTranslation('common');
  const handleToggleLang = () => {
    console.log(lang);
    if (lang === 'ru') {
      changeLanguage('en');
      setLang('en');
    } else {
      changeLanguage('ru');
      setLang('ru');
    }
  };
  return (
    <header className="flex w-full flex-row justify-between">
      <img src="/logo.svg" alt="logo" />
      <div className="flex flex-row gap-4">
        <Icon type="settings" size={64} />
        <div
          className="bg-grey-16 flex items-center justify-center rounded-4xl p-[18px]"
          onClick={handleToggleLang}
        >
          <Icon type={lang as IconType} size={28} />
        </div>
      </div>
    </header>
  );
};
