import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: { 
        home: "Home", 
        collections: "Collections", 
        bridal: "Bridal", 
        about: "About Us", 
        contact: "Contact",
        book: "Book Appointment" 
      },
      hero: {
        badge: "Est. 1985 • Indergarh",
        title1: "Masterpieces",
        title2: "in Pure Gold",
        desc: "Step into a world where heritage meets immaculate craftsmanship. Discover breathtaking bridal collections and certified diamonds handcrafted for eternity.",
        explore: "Explore Collections",
        book: "Book Appointment",
        hallmark: "100% BIS Hallmark"
      }
    }
  },
  hi: {
    translation: {
      nav: { 
        home: "होम", 
        collections: "कलेक्शन", 
        bridal: "ब्राइडल", 
        about: "हमारे बारे में", 
        contact: "संपर्क",
        book: "अपॉइंटमेंट बुक करें"
      },
      hero: {
        badge: "स्थापना 1985 • इंदरगढ़",
        title1: "शुद्ध सोने की",
        title2: "मास्टरपीस",
        desc: "एक ऐसी दुनिया में आपका स्वागत है जहाँ हमारी दशकों पुरानी विरासत और बेहतरीन कारीगरी का मिलन होता है। अनंत काल तक चलने वाले शानदार ब्राइडल कलेक्शन और प्रमाणित हीरे खोजें।",
        explore: "कलेक्शन देखें",
        book: "अपॉइंटमेंट बुक करें",
        hallmark: "100% BIS हॉलमार्क"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
