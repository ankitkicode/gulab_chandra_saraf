import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faPhoneVolume, faGlobe } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useTranslation } from 'react-i18next';
import LiveGoldTicker from '../ui/LiveGoldTicker';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.collections'), path: '/collections' },
    { name: t('nav.bridal'), path: '/bridal' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <div className="fixed w-full z-50 top-0 left-0">
        <LiveGoldTicker />
        <header
          className={`w-full transition-all duration-300 ${
            isScrolled ? 'bg-brand-offwhite shadow-md py-3' : 'bg-brand-brown py-5'
          }`}
        >
          <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 md:gap-4">
            <img src="/logo.png" alt="Gulab Chand Sarraf Logo" className="w-12 h-12 md:w-14 md:h-14 rounded-sm object-cover border border-brand-gold/50 shadow-lg" />
            <div className="flex flex-col sm:flex">
              <h1 className={`font-serif text-xl md:text-2xl font-bold tracking-wider ${isScrolled ? 'text-brand-brown' : 'text-brand-gold'}`}>
                GULAB CHAND
              </h1>
              <p className={`font-sans tracking-[0.2em] text-[10px] uppercase ${isScrolled ? 'text-brand-brown-light' : 'text-white'}`}>
                Sarraf
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {/* <button 
              onClick={toggleLanguage} 
              className={`font-sans text-xs font-bold tracking-widest uppercase transition-colors px-3 py-1 border rounded-sm flex items-center gap-2 ${
                isScrolled ? 'border-brand-brown text-brand-brown hover:bg-brand-brown hover:text-white' : 'border-white text-white hover:bg-white hover:text-brand-brown'
              }`}
            >
              <FontAwesomeIcon icon={faGlobe} /> {i18n.language === 'en' ? 'HI' : 'EN'}
            </button> */}
            
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-sm font-semibold tracking-wide uppercase transition-colors hover:text-brand-gold ${
                  location.pathname === link.path
                    ? 'text-brand-gold'
                    : isScrolled
                    ? 'text-brand-brown'
                    : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://wa.me/919617225150"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold hover:bg-brand-gold-dark text-white px-6 py-2 rounded font-sans text-sm tracking-widest uppercase transition-colors flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
              {t('nav.book')}
            </a>
          </nav>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            {/* <button 
              onClick={toggleLanguage} 
              className={`font-sans text-[10px] font-bold tracking-widest uppercase transition-colors px-2 py-1 border rounded-sm flex items-center gap-1 ${
                isScrolled ? 'border-brand-brown text-brand-brown' : 'border-white text-white'
              }`}
            >
              {i18n.language === 'en' ? 'HI' : 'EN'}
            </button> */}
            <button
              className={`text-2xl ${isScrolled ? 'text-brand-brown' : 'text-brand-gold'}`}
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <FontAwesomeIcon icon={faBars} />
            </button>
          </div>
        </div>
        </header>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-brand-offwhite flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="font-serif text-2xl text-brand-brown font-bold tracking-wider">
                GULAB CHAND <span className="block text-sm font-sans tracking-[0.2em] text-brand-gold">Sarraf</span>
              </h2>
              <button
                className="text-3xl text-brand-brown"
                onClick={closeMenu}
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
            
            <nav className="flex flex-col gap-6 p-8 overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={`font-serif text-2xl text-brand-brown hover:text-brand-gold transition-colors ${
                    location.pathname === link.path ? 'text-brand-gold' : ''
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col gap-4">
                <a
                  href="https://wa.me/919617225150"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-gold text-white text-center py-3 rounded-md font-sans tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                  {t('nav.book')}
                </a>
                <a
                  href="tel:+919617225150"
                  className="border border-brand-brown text-brand-brown text-center py-3 rounded-md font-sans tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  <FontAwesomeIcon icon={faPhoneVolume} />
                  Call Now
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
