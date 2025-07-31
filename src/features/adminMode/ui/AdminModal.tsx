import { Button } from '@shared/ui';
import { Modal } from '@shared/ui/Modal';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface AdminModalProps {
  onClose: () => void;
  isOpen: boolean;
}

export const AdminModal: React.FC<AdminModalProps> = ({ onClose, isOpen }) => {
  const { t } = useTranslation('common');
  const [password, setPassword] = useState('');
  const handleCheck = () => {
    console.log(password);
    if (password === import.meta.env.VITE_ADMIN_PASSWORD) {
      window.location.href = 'https://yandex.ru';
      onClose();
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6">
          <img src="/src/shared/assets/img/admin.png" alt="admin" className="w-32" />
          <h3 className="text-[40px]">{t('adminMode.title')}</h3>
        </div>
        <div className="bg-grey-16 flex flex-col gap-4 rounded-2xl p-5 backdrop-blur-sm">
          <h4 className="w-[90%] text-2xl">{t('adminMode.sub')}</h4>
          <input
            type="password"
            placeholder={t('adminMode.inp')}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-grey-16 placeholder:text-grey-64 w-full rounded-2xl p-4 text-2xl text-white placeholder:text-lg focus:outline-none"
          />
        </div>
        <Button color="primary" className="text-xl" onClick={handleCheck}>
          {t('continue')}
        </Button>
      </div>
    </Modal>
  );
};
