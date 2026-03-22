import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Bride",
    text: "The bridal set I bought from Gulab Chand Sarraf was absolutely breathtaking. The craftsmanship and attention to detail made my wedding day even more special. Truly royal!",
    rating: 5
  },
  {
    name: "Rajeev Verma",
    role: "Regular Customer",
    text: "We have been buying our family jewelry from them for 20 years. Their purity, transparent pricing, and exchange policies are unmatched in Indergarh.",
    rating: 5
  },
  {
    name: "Sneha Patel",
    role: "Jewelry Enthusiast",
    text: "Their Polki collection is exquisite. I visited several stores before finalizing, but the designs here were unique and the staff was extremely patient.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-brand-brown-light text-brand-offwhite relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold uppercase tracking-[0.2em] font-sans text-sm font-semibold mb-2"
          >
            Words of Trust
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-white"
          >
            Client <span className="text-brand-gold italic">Testimonials</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-[1px] bg-brand-gold mx-auto mt-6"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-brand-brown-light">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-brand-brown p-8 border border-brand-gold/20 flex flex-col items-center justify-between shadow-2xl relative"
            >
              {/* Quote Mark Decoration */}
              <div className="text-6xl text-brand-gold/10 font-serif absolute top-4 left-6">"</div>
              
              <div className="flex text-brand-gold mb-6 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FontAwesomeIcon key={i} icon={faStar} className="mx-0.5 text-sm" />
                ))}
              </div>
              <p className="font-sans font-light italic text-white/90 leading-relaxed mb-8 relative z-10">
                "{testimonial.text}"
              </p>
              <div className="relative z-10">
                <h4 className="font-serif text-xl tracking-wide text-brand-gold">{testimonial.name}</h4>
                <p className="font-sans text-xs text-white/60 tracking-widest uppercase mt-1">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
