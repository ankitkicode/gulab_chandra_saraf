import { motion } from 'framer-motion';

const HomeCTA = () => {
  return (
    <section className="py-24 bg-brand-offwhite relative border-b border-brand-gold/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-brand-brown text-center py-20 px-4 md:px-12 relative overflow-hidden border border-brand-gold/30">
          
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-white mb-6"
            >
              Ready to create your <span className="text-brand-gold italic">Legacy?</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-brand-offwhite/80 font-sans md:text-lg mb-10 leading-relaxed font-light"
            >
              Book a personalized appointment with our jewelry consultants. Experience VIP service, explore exclusive designs, and find the perfect masterpiece that speaks to you.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <a 
                href="https://wa.me/919617225150?text=Hi!%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-gold text-white px-8 py-4 px-8 py-3 rounded-sm font-sans tracking-widest uppercase text-sm font-semibold transition-all hover:bg-brand-gold-dark hover:shadow-lg"
              >
                Book via WhatsApp
              </a>
              <a 
                href="/contact"
                className="border border-brand-gold text-brand-gold px-8 py-4 px-8 py-3 rounded-sm font-sans tracking-widest uppercase text-sm font-semibold transition-all hover:bg-brand-gold/10"
              >
                Visit Our Store
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCTA;
