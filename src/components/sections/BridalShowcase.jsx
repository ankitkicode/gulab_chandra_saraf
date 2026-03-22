import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BridalShowcase = () => {
  return (
    <section className="py-24 bg-brand-brown text-brand-offwhite relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -right-40 -top-40 w-96 h-96 rounded-full border-[1px] border-brand-gold/10 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8?auto=format&fit=crop&q=80&w=800" 
                alt="Indian Bridal Jewelry" 
                className="w-full h-[600px] object-cover shadow-2xl"
              />
            </motion.div>
            
            {/* Artistic Frame */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -bottom-6 -right-6 lg:-bottom-10 lg:-right-10 w-full h-full border border-brand-gold z-0"
            ></motion.div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand-gold uppercase tracking-[0.2em] font-sans text-sm font-semibold mb-4"
            >
              The Bridal Edit
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 leading-tight"
            >
              A Symphony of <br/>
              <span className="text-brand-gold italic">Regal Heritage</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-sans font-light text-brand-offwhite/80 leading-relaxed mb-6 md:text-lg"
            >
              Your wedding day deserves nothing less than perfection. Our masterful artisans weave dreams into reality with bridal heirlooms that celebrate the glory of Indian traditions.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-sans font-light text-brand-offwhite/80 leading-relaxed mb-10 md:text-lg"
            >
              From intricate chokers to cascading raani haars, discover pieces that don't just adorn you, but transform you into a timeless visionary.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link 
                to="/bridal" 
                className="bg-brand-gold hover:bg-white hover:text-brand-brown text-white transition-colors duration-300 px-8 py-4 px-8 py-4 font-sans tracking-widest uppercase text-sm font-semibold inline-block"
              >
                Discover Bridal Jewelry
              </Link>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default BridalShowcase;
