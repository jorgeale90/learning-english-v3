import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (hash) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Detect active section
      const sections = ['home', 'glossary', 'exercises', 'about'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getLinkClass = (section) => {
    const baseClass = "px-4 py-2 mt-2 text-sm rounded-lg md:mt-8 md:ml-4 transition-all duration-300 focus:outline-none focus:shadow-outline";
    const activeClass = "bg-yellow-500 text-white font-semibold";
    const inactiveClass = "bg-transparent hover:bg-yellow-100 hover:text-gray-900";

    return `${baseClass} ${activeSection === section ? activeClass : inactiveClass}`;
  };

  return (
    <div className={`fixed top-0 left-0 right-0 w-full text-gray-700 bg-cream z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : ''}`}>
      <div className="flex flex-col max-w-screen-xl px-8 mx-auto md:items-center md:justify-between md:flex-row">
        <div className="flex flex-row items-center justify-between py-4 md:py-6">
          <div className="relative md:mt-2">
            <Link to="/" className="text-lg relative z-50 font-bold tracking-widest text-gray-900 rounded-lg focus:outline-none focus:shadow-outline">
              English Learning
            </Link>
            <svg className="h-11 z-40 absolute -top-2 -left-3" viewBox="0 0 79 79" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M35.2574 2.24264C37.6005 -0.100501 41.3995 -0.100505 43.7426 2.24264L76.7574 35.2574C79.1005 37.6005 79.1005 41.3995 76.7574 43.7426L43.7426 76.7574C41.3995 79.1005 37.6005 79.1005 35.2574 76.7574L2.24264 43.7426C-0.100501 41.3995 -0.100505 37.6005 2.24264 35.2574L35.2574 2.24264Z" fill="#65DAFF"/>
            </svg>
          </div>
          <button
            className="rounded-lg md:hidden focus:outline-none focus:shadow-outline z-50"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg fill="currentColor" viewBox="0 0 20 20" className="w-6 h-6">
              {!isOpen ? (
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM9 15a1 1 0 011-1h6a1 1 0 110 2h-6a1 1 0 01-1-1z" clipRule="evenodd"/>
              ) : (
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
              )}
            </svg>
          </button>
        </div>
        <nav className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col flex-grow md:items-center pb-4 md:pb-0 md:justify-end md:flex-row`}>
          <button className={getLinkClass('home')} onClick={() => handleNavClick('#home')}>
            {t('nav.home')}
          </button>
          <button className={getLinkClass('glossary')} onClick={() => handleNavClick('#glossary')}>
            {t('nav.glossary')}
          </button>
          <button className={getLinkClass('exercises')} onClick={() => handleNavClick('#exercises')}>
            {t('nav.exercises')}
          </button>
          <button className={getLinkClass('about')} onClick={() => handleNavClick('#about')}>
            {t('nav.about')}
          </button>
          <LanguageSwitcher />
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
