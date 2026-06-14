import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: { navbar: { home: 'Inicio', design: 'Diseñar', shop: 'Tienda', contact: 'Contacto' } } },
    en: { translation: { navbar: { home: 'Home', design: 'Design', shop: 'Shop', contact: 'Contact' } } }
  },
  lng: 'es',
  fallbackLng: 'es',
  interpolation: { escapeValue: false }
});

export default i18n;