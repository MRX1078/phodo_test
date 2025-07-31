import { NewFeatures } from '@features/newFeatures';
import { OfferModal } from '@features/offer';
import { FileData, ServiceType } from '@shared/types';
import { Button, Icon, SumComponent } from '@shared/ui';
import { Modal } from '@shared/ui/Modal';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
interface ServiceItem {
  id: number;
  name: string;
  price?: number;
  service_type: ServiceType;
}
interface CartItem {
  service: ServiceType;
  machineId: number;
  files: FileData[];
  totalPrice: number;
  priceDetails: any;
}
export const CartPage: React.FC = () => {
  const { t } = useTranslation('common');
  const navigate = useNavigate();

  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isFeaturesModalOpen, setIsFeaturesModalOpen] = useState(false);
  const [rows, setRows] = useState<ServiceItem[][]>([]);
  const [selectedService, setSelectedService] = useState<ServiceType>(
    ServiceType.document_print,
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  useEffect(() => {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      setCart(JSON.parse(cartData));
    }
  }, []);
  const handleSelectService = (service: ServiceType) => {
    setSelectedService(service);
    setIsInfoModalOpen(true);
  };
  const handleGoOffer = () => {
    setIsInfoModalOpen(false);
    setIsOfferModalOpen(true);
  };
  return (
    <>
      <div className="flex h-full flex-col gap-8">
        <div className="flex flex-row justify-center gap-8">
          <span className="flex w-full items-center justify-center text-[40px]">
            {t('cart.title')}
          </span>
          <div className="bg-grey-16 flex h-16! w-16! shrink-0 items-center justify-center rounded-4xl backdrop-blur-sm">
            <Icon type="trash" size={24} />
          </div>
        </div>
        <div className="flex h-full items-center justify-center">
          <div className="flex flex-row flex-wrap gap-4">
            <div
              className="bg-grey-16 flex h-[215px] w-[218px] flex-col items-start justify-between gap-[75px] rounded-2xl p-5 ring ring-white backdrop-blur-sm"
              onClick={() => navigate('/home')}
            >
              <h4 className="w-[243px] text-2xl">
                Добавить <br />
                еще услуги
              </h4>
              <div className="flex h-12! w-12! shrink-0 items-center justify-center rounded-4xl bg-white backdrop-blur-sm">
                <Icon type="plus" size={16} color="#746A93" />
              </div>
            </div>
            {cart &&
              cart.length > 0 &&
              cart.map((item) => (
                <div className="bg-grey-16 flex h-[215px] w-[218px] flex-col items-start justify-between rounded-2xl p-5 backdrop-blur-sm">
                  <div>
                    <h4 className="w-[200px] text-2xl text-wrap">
                      {t('home.services.' + item.service)}
                    </h4>
                    <p className="text-grey-64 text-base">
                      {item.files.length} файла / {item.totalPrice} ₽
                    </p>
                  </div>
                  <div className="bg-grey-16 flex h-12! w-12! shrink-0 items-center justify-center rounded-4xl backdrop-blur-sm">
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
            onClick={() => navigate('/checkout')}
            // disabled={
            //   loading ||
            //   !selectedColor ||
            //   !selectedFormat ||
            //   files.length === 0 ||
            //   files.some((f) => f.uploading || f.error)
            // }
          >
            {/* {loading ? t('offer.modal.calculating') : t('offer.modal.add_to_cart')} */}
            Оплатить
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
    </>
  );
};
