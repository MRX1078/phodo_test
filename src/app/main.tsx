import '../shared/styles/main.css';
import { createRoot } from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';
import { RouterProvider } from 'react-router';

import { router } from './providers/router.tsx';
import i18n, { initializeI18n } from '../shared/lib/i18n/i18n';

initializeI18n().then(() => {
  createRoot(document.getElementById('root')!).render(
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nextProvider>,
  );
});
