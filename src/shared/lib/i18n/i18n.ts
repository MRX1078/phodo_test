import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const LANGUAGES = {
  en: 'enEN',
  ru: 'ruRU',
};

const NAMESPACES = ['common'];

const loadTranslations = async () => {
  const resources: any = {};

  await Promise.all(
    Object.entries(LANGUAGES).map(async ([langCode, langDir]) => {
      resources[langCode] = {};

      await Promise.all(
        NAMESPACES.map(async (namespace) => {
          try {
            const module = await import(`./locales/${langDir}/${namespace}.ts`);
            resources[langCode][namespace] = module.default;
          } catch (error) {
            console.warn(`No translations found for ${langCode}/${namespace}`);
          }
        }),
      );
    }),
  );
  return resources;
};

// Функция для изменения языка
export const changeLanguage = (lng: string) => {
  localStorage.setItem('lang', lng);
  i18n.changeLanguage(lng);
};

// Обработчик изменений в localStorage
const setupLanguageListener = () => {
  window.addEventListener('storage', (event) => {
    if (event.key === 'lang' && event.newValue) {
      i18n.changeLanguage(event.newValue);
    }
  });
};

export const initializeI18n = async () => {
  const lang = localStorage.getItem('lang') || 'ru';
  const resources = await loadTranslations();

  i18n.use(initReactI18next).init({
    resources,
    lng: lang,
    fallbackLng: 'ru',
    ns: NAMESPACES,
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

  setupLanguageListener();
};

export default i18n;
