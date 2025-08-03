import { NewFeatures } from '@features/newFeatures';
import { OfferModal } from '@features/offer';
import { PrintColor, ServiceType } from '@shared/types';
import { Button, Icon } from '@shared/ui';
import { Modal } from '@shared/ui/Modal';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

interface ServiceItem {
  id: number;
  name: string;
  price?: number;
  service_type: ServiceType;
  initialColor?: PrintColor;
}

const SERVICES: ServiceItem[] = [
  {
    id: 1,
    name: 'blackWhite',
    price: 48,
    service_type: ServiceType.document_print,
    initialColor: PrintColor.bw,
  },
  {
    id: 2,
    name: 'color',
    price: 48,
    service_type: ServiceType.document_print,
    initialColor: PrintColor.color,
  },
  {
    id: 3,
    name: 'copy',
    price: 48,
    service_type: ServiceType.copy,
  },
  {
    id: 4,
    name: 'photo_print',
    price: 48,
    service_type: ServiceType.photo_print,
  },
  {
    id: 5,
    name: 'scan',
    price: 48,
    service_type: ServiceType.scan,
  },
  {
    id: 6,
    name: 'photo_id',
    price: 48,
    service_type: ServiceType.photo_id,
  },
  {
    id: 7,
    name: 'polaroid_print',
    price: 48,
    service_type: ServiceType.polaroid_print,
  },
];

export const HomePage: React.FC = () => {
  const { t } = useTranslation('common');
  const navigate = useNavigate();

  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isFeaturesModalOpen, setIsFeaturesModalOpen] = useState(false);
  const [rows, setRows] = useState<ServiceItem[][]>([]);
  const [selectedService, setSelectedService] = useState<ServiceType>(
    ServiceType.document_print,
  );
  const [initialColor, setInitialColor] = useState<PrintColor | null>(null);

  useEffect(() => {
    const newRows: ServiceItem[][] = [];
    let currentIndex = 0;
    let rowIndex = 0;

    while (currentIndex < SERVICES.length) {
      const isEvenRow = rowIndex % 2 === 1;
      const itemsPerRow = isEvenRow ? 3 : 2;
      newRows.push(SERVICES.slice(currentIndex, currentIndex + itemsPerRow));
      currentIndex += itemsPerRow;
      rowIndex++;
    }

    setRows(newRows);
  }, []);

  const handleSelectService = (service: ServiceType, color?: PrintColor) => {
    setSelectedService(service);
    setInitialColor(color || null);
    setIsInfoModalOpen(true);
  };

  const handleGoOffer = () => {
    setIsInfoModalOpen(false);
    setIsOfferModalOpen(true);
  };

  const handleCloseInfoModal = () => {
    setIsInfoModalOpen(false);
    setInitialColor(null);
  };

  return (
    <>
      <div className="flex h-full flex-col gap-8">
        <div className="flex flex-row gap-2">
          <div className="light-grad flex h-[52px] w-56 items-center justify-start rounded-3xl border-black p-5">
            <p className="text-base font-normal text-white">{t('home.nav.now')}</p>
          </div>
          <div
            className="bg-grey-16 flex h-[52px] w-56 items-center justify-between rounded-3xl border-black p-5 opacity-48"
            onClick={() => setIsFeaturesModalOpen(true)}
          >
            <p className="text-base font-normal text-white">{t('home.nav.services')}</p>
            <Icon type="lock" size={16} />
          </div>
          <div
            className="bg-grey-16 flex h-[52px] w-56 items-center justify-between rounded-3xl border-black p-5 opacity-48"
            onClick={() => setIsFeaturesModalOpen(true)}
          >
            <p className="text-base font-normal text-white">{t('home.nav.editors')}</p>
            <Icon type="lock" size={16} />
          </div>
        </div>
        <div className="flex h-full flex-col gap-4">
          {rows.length > 0 &&
            rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="flex h-full items-start gap-4"
                style={{ flex: '1 0 0' }}
              >
                {row.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-grey-16 flex h-full cursor-pointer flex-col items-start justify-start gap-4 rounded-3xl px-6 pt-5 font-normal`}
                    style={{ flex: '1 0 0' }}
                    onClick={() => handleSelectService(item.service_type, item.initialColor)}
                  >
                    <h4
                      className={`text-white ${row.length === 2 ? 'w-[262px] text-[40px]' : 'w-[170px] text-2xl'} wrap-normal`}
                    >
                      {t(`home.services.${item.name}`)}
                    </h4>
                    <p className="text-grey-64">
                      {t('home.price.from')} {item.price} {t('home.price.rub')}
                    </p>
                  </div>
                ))}
              </div>
            ))}
        </div>
      </div>
      <div className="relative bottom-0 left-0 flex flex-row items-center">
        <img src="/mockup.png" alt="home" />
        <p className="text-[20px] font-normal">
          {t('home.banner.1')} <br />
          {t('home.banner.sub1')} <br />
          {t('home.banner.sub2')}
        </p>
      </div>
      <Modal isOpen={isInfoModalOpen} onClose={handleCloseInfoModal}>
        <div className="flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-6">
            <img src="src/shared/assets/img/warn.png" alt="preview" className="h-32 w-32" />
            <h3 className="text-[40px] font-normal">{t('home.modal.title')}</h3>
          </div>
          <div className="flex flex-col gap-9 text-2xl font-normal">
            <div className="flex flex-row items-center gap-4">
              <span className="flex w-9 justify-center">1</span>
              <p>{t('home.modal.steps.1')}</p>
            </div>
            <div className="flex flex-row items-center gap-4">
              <span className="flex w-9 justify-center">2</span>
              <p>{t('home.modal.steps.2')}</p>
            </div>
            <div className="flex flex-row items-center gap-4">
              <span className="flex w-9 justify-center">3</span>
              <p>{t('home.modal.steps.3')}</p>
            </div>
          </div>
          <div className="bg-grey-16 relative flex w-full flex-row gap-2 overflow-hidden rounded-2xl px-6 py-5 backdrop-blur-sm">
            <p className="w-[368px] text-2xl text-white">{t('home.modal.sub')}</p>
            <img
              src="/src/shared/assets/img/powerbank.png"
              alt="lock"
              className="absolute top-0 right-0"
            />
          </div>
          <Button color="primary" className="text-xl" onClick={handleGoOffer}>
            {t('continue')}
          </Button>
        </div>
      </Modal>
      <OfferModal
        machineId={2}
        isOpen={isOfferModalOpen}
        onClose={() => setIsOfferModalOpen(false)}
        service={selectedService}
        initialColor={initialColor}
      />
      <NewFeatures
        isOpen={isFeaturesModalOpen}
        onClose={() => setIsFeaturesModalOpen(false)}
      />
    </>
  );
};
