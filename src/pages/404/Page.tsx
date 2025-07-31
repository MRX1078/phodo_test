import { Button } from '@shared/ui';
import React from 'react';
import { useTranslation } from 'react-i18next';

export const ErrorPage: React.FC = () => {
  const { t } = useTranslation('common');

  return (
    <div
      id="error-page"
      className="flex h-full flex-col items-center justify-center gap-4"
    >
      <h1 className="text-3xl font-bold">404 {t('page404.title')}</h1>
      <p className="text-xl font-normal">{t('page404.description')}</p>

      <Button color="primary" onClick={() => window.history.back()} className="w-auto">
        {t('goBack')}
      </Button>
    </div>
  );
};
