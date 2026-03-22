import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faArrowLeft, faCertificate, faWeightHanging, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { products } from '../data/products';
import { useEffect } from 'react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  // Handle product not found gracefully
  useEffect(() => {
    if (!product) {
      navigate('/collections');
    }
  }, [product, navigate]);

  if (!product) return null;

  const whatsappMessage = `Hello Gulab Chand Sarraf! I am highly interested in the *${product.name}* (ID: ${product.id}). Could I get more details and book an appointment to view this piece?`;
  const whatsappUrl = `https://wa.me/919617225150?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="pt-28 pb-20 bg-brand-offwhite min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Back Button */}
        <Link 
          to="/collections" 
          className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-brand-brown-light hover:text-brand-gold transition-colors my-5"
        >
          <FontAwesomeIcon icon={faArrowLeft} /> Back to Collections
        </Link>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Image Gallery Side */}
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6 }}
             className="relative"
          >
            <div className="border border-brand-gold/20 p-4 bg-white shadow-2xl overflow-hidden relative group">
              <img 
                src={product.img} 
                alt={product.name} 
                className="w-full h-auto md:h-[600px] object-cover transform hover:scale-110 transition-transform duration-1000"
              />
              {!product.inStock && (
                 <div className="absolute top-8 right-8 bg-brand-brown text-white px-4 py-1 text-xs tracking-widest uppercase font-semibold">
                   Made to Order
                 </div>
              )}
            </div>
          </motion.div>

          {/* Details Side */}
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="flex flex-col justify-center"
          >
            <p className="font-sans text-xs uppercase tracking-widest text-brand-gold mb-3 font-bold">{product.category} Collection</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-brown mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-2xl font-serif text-brand-brown-light italic mb-8 border-b border-brand-gold/30 pb-6">
              {product.price}
            </p>

            <p className="font-sans text-brand-brown-light leading-relaxed mb-10 text-lg font-light">
              {product.description}
            </p>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-12">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-brand-brown/5 flex items-center justify-center text-brand-gold">
                   <FontAwesomeIcon icon={faCertificate} />
                 </div>
                 <div>
                   <p className="text-[10px] uppercase tracking-widest text-brand-brown/50 font-bold mb-0.5">Purity</p>
                   <p className="font-sans text-sm md:text-base font-semibold text-brand-brown">{product.purity}</p>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-brand-brown/5 flex items-center justify-center text-brand-gold">
                   <FontAwesomeIcon icon={faWeightHanging} />
                 </div>
                 <div>
                   <p className="text-[10px] uppercase tracking-widest text-brand-brown/50 font-bold mb-0.5">Approx Weight</p>
                   <p className="font-sans text-sm md:text-base font-semibold text-brand-brown">{product.weight}</p>
                 </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20b958] text-white text-center py-4 rounded-sm font-sans tracking-widest uppercase text-sm font-bold transition-all shadow-lg flex items-center justify-center gap-3 w-full"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                Book via WhatsApp
              </a>
              
              <div className="flex items-center justify-center gap-2 mt-4 text-xs tracking-widest uppercase text-brand-brown/60 font-semibold bg-brand-brown/5 py-3 rounded-sm">
                <FontAwesomeIcon icon={faShieldHalved} className="text-brand-gold text-sm" />
                <span>100% Certified & Insured</span>
              </div>
            </div>

          </motion.div>
        
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
