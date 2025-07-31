import { Button, FileInput, Icon, SumComponent } from '@shared/ui';
import { Modal } from '@shared/ui/Modal';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { usePayModal } from '../model/usePayModal';
import QRCode from 'react-qr-code';
interface OfferModalProps {
  onClose: () => void;
  isOpen: boolean;
}

export const PayModal: React.FC<OfferModalProps> = ({ onClose, isOpen }) => {
  const { t } = useTranslation('common');

  const [toQR, setToQR] = useState('');
  const [isDisabled, setIsDisabled] = useState(true);
  const {
    handleCreateOrder,
    setSelectedPaymentMethod,
    selectedPaymentMethod,
    handleImitationPay,
    cart,
    setCart,
    setStep,
    step,
    lastQR,
    orderNumber,
    paymentStatus,
  } = usePayModal();
  useEffect(() => {
    if (step === 1) {
      setSelectedPaymentMethod(null);
    }
    if (step === 4) {
      setTimeout(() => {
        setStep(5);
      }, 6000);
    }
    if (step === 5) {
      setTimeout(() => {
        setIsDisabled(false);
      }, 5000);
    }
  }, [step]);
  const handlePayClick = async () => {
    const result = await handleCreateOrder();
    if (result?.success && result?.order) {
      setStep(3);
      if (selectedPaymentMethod === 'sbp') {
        setToQR(result?.order.payload);
      }
    } else {
      // Показать ошибку
    }
  };
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      haveCloseBtn={step !== 3 && step !== 4 && step !== 5}
    >
      {step === 1 && (
        <div className="flex flex-col items-center gap-12">
          <h3 className="text-[40px] font-normal">{t('payModal.step1.title')}</h3>

          <div className="flex flex-col gap-9 text-2xl font-normal">
            <div className="flex flex-row items-center gap-4">
              <span className="flex w-9 justify-center">1</span>
              <p>{t('payModal.step1.steps.1')}</p>
            </div>
            <div className="flex flex-row items-center gap-4">
              <span className="flex w-9 justify-center">2</span>
              <p>{t('payModal.step1.steps.2')}</p>
            </div>
            <div className="flex flex-row items-center gap-4">
              <span className="flex w-9 justify-center">3</span>
              <p>{t('payModal.step1.steps.3')}</p>
            </div>
          </div>
          <div className="bg-grey-16 relative flex h-[140px] w-full flex-row gap-2 overflow-hidden rounded-2xl px-6 py-5 backdrop-blur-sm">
            <p className="flex w-[368px] items-center justify-center text-2xl text-white">
              {t('payModal.step1.sub')}
            </p>
            <img
              src="/src/shared/assets/img/warn.png"
              alt="lock"
              className="absolute top-2 right-0 rotate-342"
            />
          </div>
          <Button color="primary" className="text-xl" onClick={() => setStep(2)}>
            {t('payModal.step1.btn')}
          </Button>
        </div>
      )}
      {step === 2 && (
        <div className="flex flex-col items-center gap-12">
          <h3 className="text-[40px] font-normal">{t('payModal.step2.title')}</h3>

          <div className="flex w-full flex-col gap-6">
            <div
              className={`bg-grey-16 flex w-full flex-row items-center justify-start gap-4 rounded-2xl py-2 pr-6 pl-4 backdrop-blur-sm ${selectedPaymentMethod === 'sbp' ? 'ring ring-white' : ''}`}
              onClick={() => setSelectedPaymentMethod('sbp')}
            >
              <img
                src="/src/shared/assets/img/sbp.png"
                alt="sbp"
                className="h-auto w-12"
              />
              <span className="text-xl">{t('payModal.step2.variants.sbp')}</span>
            </div>
            <div
              className={`bg-grey-16 flex w-full flex-row items-center justify-start gap-4 rounded-2xl py-2 pr-6 pl-4 backdrop-blur-sm ${selectedPaymentMethod === 'card' ? 'ring ring-white' : ''}`}
              onClick={() => setSelectedPaymentMethod('card')}
            >
              <img
                src="/src/shared/assets/img/card.png"
                alt="sbp"
                className="h-auto w-12"
              />
              <span className="text-xl">{t('payModal.step2.variants.card')}</span>
            </div>
          </div>
          <Button color="primary" className="text-xl" onClick={handlePayClick}>
            {t('continue')}
          </Button>
        </div>
      )}
      {step === 3 && selectedPaymentMethod === 'sbp' && orderNumber && (
        <div className="flex h-full w-full flex-col items-center justify-center">
          <div className="flex items-center justify-center p-[50px]">
            <QRCode
              value={toQR}
              size={250}
              bgColor="#ffffff"
              fgColor="#000000"
              level="Q" // Уровень коррекции ошибок (L, M, Q, H)
            />
          </div>
          <Button onClick={() => handleImitationPay(orderNumber.toString())}>
            ИМИТАЦИЯ ОПЛАТЫ
          </Button>
        </div>
      )}
      {step === 3 && selectedPaymentMethod === 'card' && orderNumber && (
        <div className="flex h-full w-full items-center justify-center">
          <img
            src="/src/shared/assets/img/check.png"
            alt="check icon"
            className="h-auto w-32"
          />
          <h3 className="text-[40px]">{t('payModal.step3.title')}</h3>
          <Button onClick={() => handleImitationPay(orderNumber.toString())}></Button>
        </div>
      )}
      {step === 4 && (
        <div className="flex flex-col">
          <img
            src="/src/shared/assets/img/check.png"
            alt="check icon"
            className="h-auto w-32"
          />
          <h4 className="text-2xl">Оплата прошла успешно!</h4>
        </div>
      )}
      {step === 5 && (
        <div className="flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center justify-center p-[50px]">
              <QRCode
                value={lastQR}
                size={250}
                bgColor="#ffffff"
                fgColor="#000000"
                level="Q" // Уровень коррекции ошибок (L, M, Q, H)
              />
            </div>

            <div className="flex flex-col items-center gap-4">
              <h3 className="text-[40px]">Твой заказ оформлен</h3>
              <span className="text-gray-64 text-2xl">ID: {orderNumber}</span>
            </div>
          </div>

          <div className="bg-grey-16 flex items-center justify-center rounded-2xl px-6 py-5 backdrop-blur-sm">
            <p className="text-2xl">
              Отсканируй QR-код, чтобы отследить свой заказ. Как только все будет готово —
              появится код для получения!
            </p>
          </div>
          <Button color="primary" onClick={onClose}>
            Готово!
          </Button>
        </div>
      )}
      {/* {step === 5 && paymentStatus === 'failed' && (
        <div className="flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-6">
             <div className="flex items-center justify-center p-[50px]">
              <QRCode
                value={lastQR}
                size={250}
                bgColor="#ffffff"
                fgColor="#000000"
                level="Q" // Уровень коррекции ошибок (L, M, Q, H)
              />
            </div>
            <div className="flex flex-col items-center gap-4">
              <h3 className="text-[40px]">Произошла ошибка!</h3>
              <span className="text-gray-64 text-2xl">ID: {orderNumber}</span>
            </div>
          </div>

          <p className="text-2xl">
            Сфотографируй ошибку и отправьте нам чат поддержки перейдя по QR
          </p>

          <Button color="primary" onClick={onClose}>
            Готово!
          </Button>
        </div>
      )} */}
    </Modal>
  );
};
