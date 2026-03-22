import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGem, faHandshakeAngle, faScaleBalanced, faCertificate } from '@fortawesome/free-solid-svg-icons';

const reasons = [
  {
    icon: faCertificate,
    title: "100% Certified Purity",
    desc: "Every piece is BIS Hallmarked, ensuring the exact gold karatage and authenticity you pay for."
  },
  {
    icon: faHandshakeAngle,
    title: "Generational Trust",
    desc: "Serving the community of Indergarh since 1985 with uncompromised integrity and transparent pricing."
  },
  {
    icon: faGem,
    title: "Master Craftsmanship",
    desc: "Meticulous attention to detail by master karigars for designs that stand the test of time."
  },
  {
    icon: faScaleBalanced,
    title: "Fair Exchange Value",
    desc: "We offer the most transparent and highest return value on your old gold and diamond exchanges."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] bg-brand-offwhite border-y border-brand-gold/20">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-brand-brown"
          >
            The Gulab Chand <span className="text-brand-gold italic">Promise</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-[1px] bg-brand-gold mx-auto mt-6"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 border border-brand-gold/10 hover:border-brand-gold/40 transition-colors shadow-sm hover:shadow-xl text-center flex flex-col items-center group"
            >
              <div className="w-16 h-16 rounded-full bg-brand-offwhite flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <FontAwesomeIcon icon={reason.icon} className="text-2xl text-brand-gold" />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-brown mb-4">{reason.title}</h3>
              <p className="font-sans font-light text-brand-brown-light text-sm leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
