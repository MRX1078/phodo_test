import { AdminModal } from '@features/adminMode';
import { changeLanguage } from '@shared/lib/i18n/i18n';
import { Icon, IconType } from '@shared/ui';
// <<< ИЗМЕНЕНИЕ: Добавляем `useEffect`
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';

export const Header: React.FC = () => {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'ru');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { pathname } = useLocation(); // <<< ИЗМЕНЕНИЕ: Деструктурируем pathname для удобства
  const navigate = useNavigate();

  // <<< ИЗМЕНЕНИЕ: Добавляем состояние для отслеживания пустоты корзины
  const [isCartEmpty, setIsCartEmpty] = useState(true);

  // <<< ИЗМЕНЕНИЕ: Этот хук будет проверять состояние корзины при каждой смене URL
  useEffect(() => {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      const parsedCart = JSON.parse(cartData);
      // Если в корзине 0 элементов, она считается пустой
      setIsCartEmpty(parsedCart.length === 0);
    } else {
      // Если в localStorage вообще нет записи 'cart', она точно пуста
      setIsCartEmpty(true);
    }
  }, [pathname]); // Зависимость от pathname заставит эффект срабатывать при каждом переходе на новую страницу

  const handleToggleLang = () => {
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
          {pathname === '/home' && (
            <div className="flex flex-row gap-4">
              {/* <<< ИЗМЕНЕНИЕ: Оборачиваем иконку корзины в условный рендеринг */}
              {!isCartEmpty && (
                <div
                  className="bg-grey-16 flex cursor-pointer items-center justify-center rounded-4xl p-[18px]"
                  onClick={() => navigate('/cart')}
                >
                  <Icon type="cart" size={26} />
                </div>
              )}
              <Icon type="settings" size={64} onClick={() => setIsModalOpen(true)} />
            </div>
          )}
          <div
            className="bg-grey-16 flex cursor-pointer items-center justify-center rounded-4xl p-[18px]"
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
