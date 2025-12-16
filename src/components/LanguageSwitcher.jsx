import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="px-4 py-2 mt-2 text-sm bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg md:mt-8 md:ml-4 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:shadow-outline transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 font-semibold"
    >
      {i18n.language === 'en' ? '🇪🇸 ES' : '🇺🇸 EN'}
    </button>
  );
};

export default LanguageSwitcher;
