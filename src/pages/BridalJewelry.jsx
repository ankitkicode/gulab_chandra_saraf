import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCrown, faHeart, faStar, faInfinity } from '@fortawesome/free-solid-svg-icons';

const BridalJewelry = () => {
  return (
    <div className="bg-brand-offwhite min-h-screen overflow-hidden">
      
      {/* 1. Immersive Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center bg-brand-brown">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8?auto=format&fit=crop&q=80&w=2000" 
             alt="Indian Bride" 
             className="w-full h-full object-cover opacity-40"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-brand-brown via-brand-brown/50 to-transparent"></div>
           <div className="absolute inset-0 bg-gradient-to-r from-brand-brown via-transparent to-brand-brown"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-16 h-[1px] bg-brand-gold"></div>
            <p className="text-brand-gold uppercase tracking-[0.4em] font-sans text-xs md:text-sm font-semibold">
              The Grandeur of Wedding
            </p>
            <div className="w-16 h-[1px] bg-brand-gold"></div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-6 drop-shadow-2xl"
          >
            Bridal <span className="text-brand-gold italic font-light drop-shadow-xl block mt-2">Heirlooms</span>
          </motion.h1>
          
          <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.6, duration: 1 }}
             className="text-white/90 font-sans tracking-widest uppercase text-sm md:text-md max-w-xl mx-auto leading-relaxed border-b border-brand-gold/50 pb-8"
          >
            Crafting the ultimate expression of love, tradition, and royalty for your most spectacular day.
          </motion.p>
        </div>
      </section>

      {/* 2. Asymmetrical Story Section */}
      <section className="py-24 md:py-32 px-4 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-brown/5"></div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            {/* Left Image grid */}
            <div className="w-full lg:w-1/2 relative h-[600px]">
               <motion.div 
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 1 }}
                 className="absolute top-0 left-0 w-3/4 h-[400px] z-10 border border-brand-gold/30 bg-white p-2 shadow-2xl"
               >
                 <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600" alt="Detail 1" className="w-full h-full object-cover" />
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 1, delay: 0.3 }}
                 className="absolute bottom-0 right-0 w-2/3 h-[350px] z-20 border border-brand-gold/50 bg-brand-brown p-2 shadow-2xl"
               >
                 <img src="https://plus.unsplash.com/premium_photo-1681276170425-783df4c947bb?auto=format&fit=crop&q=80&w=600" alt="Detail 2" className="w-full h-full object-cover opacity-90" />
               </motion.div>
            </div>

            {/* Right Content */}
            <div className="w-full lg:w-1/2">
               <motion.h2 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-brown mb-8 leading-tight"
               >
                 Your Story, <br/>Woven in <span className="text-brand-gold italic">Pure Gold.</span>
               </motion.h2>
               <div className="w-16 h-[1px] bg-brand-gold mb-8"></div>
               
               <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.2 }}
                 className="font-sans text-brand-brown-light leading-loose text-lg mb-8 font-light"
               >
                 A wedding is not just an event; it is the genesis of a lifetime legacy. At Gulab Chand Sarraf, our master artisans meticulously curate bridal sets that harmonize centuries-old Indian heritage with the contemporary grace of today's bride.
               </motion.p>
               <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.3 }}
                 className="font-sans text-brand-brown-light leading-loose text-lg font-light"
               >
                 From majestic Rajwada Kundan Chokers to divine South Indian Temple masterworks, you don't just wear our jewelry—you embody a timeless tradition.
               </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Bridal Journey / Icons */}
      <section className="py-24 bg-brand-brown text-brand-offwhite relative border-y border-brand-gold/30">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-5 pointer-events-none"></div>
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
           
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-gold mb-4">The Custom Bridal Experience</h2>
             <p className="font-sans font-light text-white/70 max-w-2xl mx-auto">We offer a personalized consultation to match your wedding trousseau seamlessly.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
              {[
                { icon: faHeart, title: "1. The Vision", desc: "Share your dream look, outfit colors, and themes with our bridal consultants." },
                { icon: faCrown, title: "2. The Selection", desc: "Private viewing of our most exclusive, locked-vault bridal masterpieces." },
                { icon: faStar, title: "3. The Customization", desc: "Minor modifications, gemstone tailoring, and perfect fitting adjustments." },
                { icon: faInfinity, title: "4. The Legacy", desc: "Take home your heirloom piece, packaged royally for your special day." }
              ].map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="flex flex-col items-center group cursor-default"
                >
                  <div className="w-20 h-20 rounded-full border border-brand-gold/30 flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-brand-brown transition-all duration-500">
                    <FontAwesomeIcon icon={step.icon} className="text-3xl text-brand-gold group-hover:text-brand-brown transition-colors" />
                  </div>
                  <h3 className="font-serif text-xl text-white mb-3">{step.title}</h3>
                  <p className="font-sans text-sm text-white/60 font-light leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* 4. Luxury Booking CTA */}
      <section className="py-32 px-4 bg-brand-offwhite relative">
        <div className="container mx-auto max-w-4xl">
           <div className="bg-white border border-brand-gold/20 shadow-2xl p-10 md:p-16 text-center relative overflow-hidden">
             {/* Decor */}
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-gold-dark via-brand-gold to-brand-gold-dark"></div>
             
             <h2 className="text-4xl md:text-5xl font-serif text-brand-brown mb-6">Enter Our Bridal Lounge</h2>
             <p className="font-sans text-brand-brown-light leading-relaxed max-w-2xl mx-auto mb-10 text-lg">
               Our VIP Bridal Lounge in Indergarh offers a secluded, luxurious environment for you and your family to make these lifetime decisions. 
             </p>
             
             <a 
               href="https://wa.me/919617225150?text=Hello!%20I'm%20a%20bride-to-be%20and%20would%20love%20to%20book%20a%20private%20bridal%20consultation%20at%20your%20lounge."
               target="_blank"
               rel="noopener noreferrer"
               className="inline-block bg-brand-brown text-brand-gold px-12 py-5 font-sans tracking-[0.2em] uppercase text-sm font-bold transition-all hover:bg-brand-gold hover:text-white shadow-xl"
             >
               Reserve Your Consultation
             </a>
             
             <p className="font-sans text-xs tracking-widest uppercase text-brand-brown/40 mt-8 font-semibold">
               Strictly By Appointment for Bridal Viewings
             </p>
           </div>
        </div>
      </section>

    </div>
  );
};

export default BridalJewelry;
