import { Button } from '@shared/ui';
import { Modal } from '@shared/ui/Modal';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface NewFeaturesModalProps {
  onClose: () => void;
  isOpen: boolean;
}

export const NewFeatures: React.FC<NewFeaturesModalProps> = ({ onClose, isOpen }) => {
  const { t } = useTranslation('common');

  return (
    <Modal isOpen={isOpen} onClose={onClose} haveCloseBtn={false}>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6">
          <img src="/src/shared/assets/img/check.png" alt="check" className="w-32" />
          <div className="flex flex-col gap-4">
            <h3 className="text-[40px]">{t('newFeatures.title')}</h3>
            <p>{t('newFeatures.sub')}</p>
          </div>
        </div>

        <Button color="primary" className="text-xl" onClick={onClose}>
          {t('newFeatures.btn')}
        </Button>
      </div>
    </Modal>
  );
};
