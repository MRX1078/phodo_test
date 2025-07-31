import { AdminModal } from '@features/adminMode';
import { changeLanguage } from '@shared/lib/i18n/i18n';
import { Icon, IconType } from '@shared/ui';
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

export const Header: React.FC = () => {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'ru');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = useLocation();
  const navigate = useNavigate();
  console.log(pathname);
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
    <>
      <header className="flex w-full flex-row justify-between">
        <img src="/logo.svg" alt="logo" onClick={() => navigate('/')} />
        <div className="flex flex-row gap-4">
          {pathname.pathname === '/home' && (
            <div className="flex flex-row gap-4">
              <div className="bg-grey-16 flex items-center justify-center rounded-4xl p-[18px]">
                <Icon type="cart" size={26} onClick={() => navigate('/cart')} />
              </div>
              <Icon type="settings" size={64} onClick={() => setIsModalOpen(true)} />
            </div>
          )}
          <div
            className="bg-grey-16 flex items-center justify-center rounded-4xl p-[18px]"
            onClick={handleToggleLang}
          >
            <Icon type={lang as IconType} size={28} />
          </div>
        </div>
      </header>
      <AdminModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
