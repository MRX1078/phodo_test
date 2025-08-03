import { PayModal } from '@features/payModal';
import { FileData, ServiceType } from '@shared/types';
import { Button, Icon, SumComponent } from '@shared/ui';
import React, { useEffect, useState } from 'react'; // <<< ИЗМЕНЕНИЕ: useRef больше не нужен
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

// Интерфейсы без изменений
interface ServiceItem {
  id: number;
  name: string;
  price?: number;
  service_type: ServiceType;
}
interface CartItem {
  id: number;
  service: ServiceType;
  machineId: number;
  files: FileData[];
  totalPrice: number;
  priceDetails: any;
}

export const CartPage: React.FC = () => {
  const { t } = useTranslation('common');
  const navigate = useNavigate();

  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Этот хук, как и раньше, просто загружает данные при входе на страницу
  useEffect(() => {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      setCart(JSON.parse(cartData));
    }
  }, []);

  // <<< ИЗМЕНЕНИЕ: Мы полностью убрали useEffect, который следил за корзиной.
  // Теперь редирект не будет происходить автоматически при загрузке.

  const handleGoPay = () => {
    setIsPayModalOpen(false);
  };

  const deleteCartItem = (id: number) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));

    // <<< ИЗМЕНЕНИЕ: Добавляем проверку и навигацию ПРЯМО СЮДА
    // Если после удаления товара корзина опустела, перенаправляем.
    if (updatedCart.length === 0) {
      navigate('/home');
    }
  };

  const handleClearCart = () => {
    // Очищаем состояние и хранилище
    setCart([]);
    localStorage.removeItem('cart');

    // <<< ИЗМЕНЕНИЕ: Сразу же перенаправляем на главный экран
    navigate('/home');
  };

  return (
    <>
      <div className="flex h-full flex-col gap-8">
        <div className="flex flex-row justify-center gap-8">
          <span className="flex w-full items-center justify-center text-[40px]">
            {t('cart.title')}
          </span>
          <div
            className="bg-grey-16 flex h-16! w-16! shrink-0 cursor-pointer items-center justify-center rounded-4xl backdrop-blur-sm"
            // Обработчик остается тот же, но теперь логика внутри него
            onClick={handleClearCart}
          >
            <Icon type="trash" size={24} />
          </div>
        </div>
        <div className="flex h-full items-center justify-center">
          <div className="flex flex-row flex-wrap gap-4">
            <div
              className="bg-grey-16 flex h-[215px] w-[218px] flex-col items-start justify-between gap-[75px] rounded-2xl p-5 ring ring-white backdrop-blur-sm"
              onClick={() => navigate('/home')}
            >
              <h4 className="w-[150px] text-2xl">{t('cart.addServices')}</h4>
              <div className="flex h-12! w-12! shrink-0 items-center justify-center rounded-4xl bg-white backdrop-blur-sm">
                <Icon type="plus" size={16} color="#746A93" />
              </div>
            </div>
            {cart &&
              cart.length > 0 &&
              cart.map((item) => (
                <div
                  className="bg-grey-16 flex h-[215px] w-[218px] flex-col items-start justify-between rounded-2xl p-5 backdrop-blur-sm"
                  key={item.id}
                >
                  <div>
                    <h4 className="w-[200px] text-2xl text-wrap">
                      {t('home.services.' + item.service)}
                    </h4>
                    <p className="text-grey-64 text-base">
                      {item.files.length} файла / {item.totalPrice} ₽
                    </p>
                  </div>
                  <div
                    className="bg-grey-16 flex h-12! w-12! shrink-0 cursor-pointer items-center justify-center rounded-4xl backdrop-blur-sm"
                    onClick={() => deleteCartItem(item.id)}
                  >
                    <Icon type="trash" size={16} />
                  </div>
                </div>
              ))}
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          <SumComponent
            sum={cart.reduce((total, item) => total + item.totalPrice, 0)}
            items={cart.map((item) => ({
              name: t('home.services.' + item.service),
              price: item.totalPrice,
            }))}
          />
          <Button
            color="primary"
            className="text-xl"
            onClick={() => setIsPayModalOpen(true)}
            disabled={cart.length === 0}
          >
            {t('cart.pay')}
          </Button>
        </div>
      </div>

      <div className="relative bottom-0 left-0 flex flex-row items-center">
        <img src="/mockup.png" alt="home" />
        <p className="text-[20px] font-normal">
          {t('home.banner.2')} <br />
          {t('home.banner.sub1')} <br />
          {t('home.banner.sub2')}
        </p>
      </div>
      <PayModal isOpen={isPayModalOpen} onClose={() => setIsPayModalOpen(false)} />
    </>
  );
};
