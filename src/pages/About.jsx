import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-brand-offwhite min-h-screen">
      
      {/* 1. Hero / Title Section */}
      <section className="pt-32 pb-20 px-4 bg-brand-brown relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-gold uppercase tracking-[0.3em] font-sans text-sm font-semibold mb-6"
          >
            Since 1985
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight drop-shadow-lg"
          >
            A Legacy of <br/>
            <span className="text-brand-gold italic">Uncompromising Trust</span>
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="w-24 h-[1px] bg-brand-gold mx-auto"
          ></motion.div>
        </div>
      </section>

      {/* 2. Overlapping Split Story */}
      <section className="py-24 px-4 bg-brand-offwhite">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-8 lg:gap-24 relative">
            
            {/* The Visuals */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-full md:w-1/2 relative h-[500px] lg:h-[700px] flex items-center justify-center p-4 lg:p-8"
            >
              <div className="absolute inset-0 border border-brand-gold/30 rounded-t-full transform translate-x-4 translate-y-4"></div>
              <div className="absolute inset-0 bg-white shadow-2xl p-3 border border-brand-gold/10 rounded-t-full z-10">
                 <img 
                   src="https://images.unsplash.com/photo-1574681434317-09f1da6f61dc?auto=format&fit=crop&q=80&w=800" 
                   alt="Heritage Craftsmanship" 
                   className="w-full h-full object-cover rounded-t-full"
                 />
              </div>
              
              <div className="absolute -bottom-6 -right-6 lg:-right-12 z-20 bg-brand-brown text-white p-6 md:p-10 text-center shadow-2xl border border-brand-gold/40">
                <span className="block text-5xl md:text-6xl font-serif text-brand-gold mb-2">35+</span>
                <span className="font-sans text-xs md:text-sm tracking-widest uppercase font-semibold">Years of<br/>Excellence</span>
              </div>
            </motion.div>

            {/* The Verbiage */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="w-full md:w-1/2 pt-12 md:pt-0"
            >
              <h2 className="text-4xl md:text-5xl font-serif text-brand-brown mb-8 leading-tight">
                Rooted in <span className="text-brand-gold italic">Indergarh.</span> <br/>
                Destined for Eternity.
              </h2>
              
              <div className="space-y-6 text-brand-brown-light font-sans text-lg font-light leading-relaxed">
                <p>
                  Established in the thriving heart of Indergarh, Madhya Pradesh, Gulab Chand Sarraf was founded on a singular, unwavering principle: that true jewelry is an invisible thread connecting generations.
                </p>
                <p>
                  For over three decades, our establishment has transcended the typical jewelry retail experience. We act as custodians of wealth, purveyors of art, and trusted advisors to countless families marking their most sacred milestones.
                </p>
                <p className="pl-6 border-l-2 border-brand-gold/50 italic text-brand-brown">
                  "Every ounce of gold we sell is weighed not just on our scales, but against the weight of our family's honor and the trust you place in us."
                </p>
                <p>
                  From strict 100% BIS Hallmarking to ethically sourced, flawless diamonds, our commitment to absolute purity and total transparency forms the bedrock of our legacy. We invite you to experience craftsmanship where there are no compromises.
                </p>
              </div>

              <div className="mt-10 pt-10 border-t border-brand-gold/20 flex items-center justify-between">
                 <div>
                   <h3 className="font-serif text-2xl text-brand-brown mb-1">Gulab Chand Sarraf</h3>
                   <p className="font-sans text-xs tracking-widest uppercase text-brand-gold font-bold">Founder</p>
                 </div>
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Signature_placeholder.svg/300px-Signature_placeholder.svg.png" className="w-32 opacity-30 invert" alt="Signature" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="py-24 bg-brand-brown text-white">
        <div className="container mx-auto px-4 max-w-6xl">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-serif text-brand-gold mb-4">Our Pillars of Excellence</h2>
             <p className="font-sans font-light text-white/70 max-w-2xl mx-auto">The unshakeable standards that define every interaction at our showroom.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Absolute Purity", desc: "No compromises. 100% BIS Hallmarked jewelry that guarantees the karatage you invest in." },
                { title: "Transparent Billing", desc: "Clear breakdowns of gold rate, weight, and making charges. No hidden costs. Ever." },
                { title: "Lifetime Exchange", desc: "Our relationship doesn't end at the sale. Enjoy lifetime upgrade and exchange values on our hallmark pieces." }
              ].map((val, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="border border-brand-gold/20 p-10 hover:bg-brand-gold/5 transition-colors"
                >
                   <h3 className="font-serif text-2xl text-brand-gold mb-4">{val.title}</h3>
                   <p className="font-sans font-light text-white/80 leading-relaxed">{val.desc}</p>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

    </div>
  );
};

export default About;
