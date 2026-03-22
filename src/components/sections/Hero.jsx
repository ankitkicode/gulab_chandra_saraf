import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Hero = () => {
  const { t } = useTranslation();
  return (
    <section className="relative h-screen min-h-[700px] bg-brand-brown overflow-hidden flex items-center justify-center">
      
      {/* Dynamic Background Image Carousel effect (using single image for now but fully styled) */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        style={{ 
          backgroundImage: "url('https://content.jdmagicbox.com/comp/def_content/gold_jewellery_showrooms/default-gold-jewellery-showrooms-25.jpg')" 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-brand-brown/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-brown via-transparent to-brand-brown/30"></div>
      </motion.div>

      <div className="container mx-auto px-4 md:px-12 relative z-10 flex flex-col md:flex-row items-center pt-20">
        
        {/* Left Side Content */}
        <div className="w-full md:w-3/5 text-left md:pr-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-brand-gold"></div>
              <p className="text-brand-gold uppercase tracking-[0.3em] font-sans text-xs md:text-sm font-semibold">
                {t('hero.badge')}
              </p>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-[1.1] drop-shadow-2xl">
              {t('hero.title1')} <br />
              <span className="text-brand-gold italic font-light drop-shadow-xl">{t('hero.title2')}</span>
            </h1>
            
            <p className="text-brand-offwhite/80 font-sans max-w-xl mb-12 md:text-lg font-light leading-relaxed border-l-2 border-brand-gold/50 pl-6">
              {t('hero.desc')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="/collections"
                className="bg-brand-gold text-brand-brown px-10 py-4 rounded-sm font-sans tracking-[0.2em] uppercase text-xs md:text-sm font-extrabold transition-all hover:bg-white hover:text-brand-brown shadow-xl"
              >
                {t('hero.explore')}
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/919617225150"
                className="group relative border border-brand-gold/50 text-white px-10 py-4 rounded-sm font-sans tracking-[0.2em] uppercase text-xs md:text-sm font-semibold transition-all hover:border-brand-gold overflow-hidden"
              >
                <div className="absolute inset-0 bg-brand-gold/10 w-0 group-hover:w-full transition-all duration-300"></div>
                <span className="relative">{t('hero.book')}</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right Side Visual Arch */}
        <div className="hidden md:flex w-full md:w-2/5 justify-end relative h-[600px] items-center">
            {/* Aesthetic Arch framing the models jewelry */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="relative w-72 lg:w-96 h-[450px] lg:h-[550px]"
            >
              <div className="absolute inset-0 border border-brand-gold/30 rounded-t-full rounded-b-sm transform translate-x-4 -translate-y-4"></div>
              <div className="absolute inset-0 border border-brand-gold rounded-t-[1000px] rounded-b-sm overflow-hidden z-10 shadow-2xl">
                <img 
                  src="https://content.jdmagicbox.com/comp/def_content/silver-jewellery-showrooms/4-silver-jewellery-showrooms-4-kfbep.jpg"
                  alt="Premium Jewelry" 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-1000"
                />
              </div>
              
              {/* Floating Badge */}
               <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-12 top-1/2 bg-white p-4 shadow-2xl z-20 flex items-center gap-4"
               >
                  <div className="w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center">
                    <span className="text-brand-gold font-serif text-xl">100</span>
                  </div>
                  <div>
                    <h4 className="font-serif text-brand-brown leading-tight">{t('hero.hallmark')}</h4>
                  </div>
               </motion.div>
            </motion.div>
        </div>

      </div>

      {/* Mouse scroll icon */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-brand-gold/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-brand-gold rounded-full"></div>
        </div>
      </motion.div>
      
    </section>
  );
};

export default Hero;
