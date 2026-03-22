import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const collections = [
  { 
    title: "Kundan & Polki", 
    desc: "Royal heritage designs passed down through generations.", 
    img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    title: "Temple Jewelry", 
    desc: "Divine craftsmanship evoking spiritual elegance.", 
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    title: "Diamond Extravaganza", 
    desc: "Modern brilliance for the contemporary woman.", 
    img: "https://www.gautambanerjee.in/cdn/shop/products/B079_DiamondExtravaganza_01.jpg?v=1629287434" 
  }
];

const FeaturedCollections = () => {
  return (
    <section className="py-24 bg-brand-offwhite">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold uppercase tracking-[0.2em] font-sans text-sm font-semibold mb-2"
          >
            Curated For You
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-brand-brown"
          >
            Featured Collections
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-24 h-[1px] bg-brand-gold mx-auto mt-6"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {collections.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden relative h-96 mb-6">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
                <div className="absolute inset-0 border border-brand-gold/0 group-hover:border-brand-gold/50 m-4 transition-all duration-500"></div>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-2xl text-brand-brown mb-2 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                <p className="font-sans font-light text-brand-brown-light text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link 
            to="/collections" 
            className="inline-block border-b-2 border-brand-gold text-brand-brown font-sans tracking-widest uppercase text-sm font-semibold pb-1 hover:text-brand-gold transition-colors"
          >
            View All Collections
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedCollections;
