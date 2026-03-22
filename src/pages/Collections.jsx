import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faSearch } from '@fortawesome/free-solid-svg-icons';
import { products, getCategories } from '../data/products';

const Collections = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const categories = getCategories();

  // Filter Logic
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20 pb-20 bg-brand-offwhite min-h-screen">
      
      {/* Page Header */}
      <div className="bg-brand-brown text-white py-16 px-4 text-center border-b border-brand-gold">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Masterpiece <span className="text-brand-gold italic">Collections</span></h1>
        <p className="font-sans font-light text-white/80 max-w-2xl mx-auto">
          Explore our extensive range of handcrafted jewelry designed for those with exceptional taste.
        </p>
      </div>

      <div className="container mx-auto px-4 mt-12">
        {/* Filters & Actions Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-brand-gold/20 pb-8 mb-10">
          
          {/* Category Tabs */}
          <div className="flex overflow-x-auto w-full md:w-auto gap-2 pb-2 md:pb-0 hide-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 whitespace-nowrap font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-sm ${
                  selectedCategory === category 
                  ? 'bg-brand-brown text-brand-gold' 
                  : 'bg-white text-brand-brown hover:bg-brand-brown/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
             <input 
               type="text" 
               placeholder="Search designs..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-white border border-gray-200 py-2.5 px-4 pr-10 focus:outline-none focus:border-brand-gold font-sans text-sm transition-colors rounded-sm"
             />
             <FontAwesomeIcon icon={faSearch} className="absolute right-3 top-3 text-brand-brown-light" />
          </div>

        </div>

        {/* Results Info */}
        <p className="font-sans text-sm text-brand-brown-light mb-6">
          Showing {filteredProducts.length} Exclusive Designs
        </p>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                className="group cursor-pointer bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:border-brand-gold/50 transition-all duration-500"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="overflow-hidden relative p-4 flex items-center justify-center">
                    <img 
                      src={product.img} 
                      alt={product.name} 
                      className="w-full h-[400px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Overlay CTA */}
                    <div className="absolute inset-0 bg-brand-brown/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="bg-brand-brown/80 backdrop-blur-sm text-brand-gold px-6 py-3 uppercase text-xs tracking-widest font-semibold border border-brand-gold">
                        View Details
                      </span>
                    </div>
                  </div>
                  <div className="text-center p-6 bg-white z-10 relative">
                    <p className="font-sans text-xs uppercase tracking-widest text-brand-gold mb-2 font-semibold">{product.category}</p>
                    <h3 className="font-serif text-2xl text-brand-brown mb-2">{product.name}</h3>
                    <p className="font-sans text-sm text-brand-brown-light italic">{product.price}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredProducts.length === 0 && (
            <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               className="col-span-full text-center py-20"
            >
              <h3 className="font-serif text-2xl text-brand-brown mb-2">No designs found</h3>
              <p className="font-sans text-brand-brown-light">Please try adjusting your filters or search query.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="mt-6 border-b border-brand-gold text-brand-gold uppercase tracking-widest text-sm font-semibold pb-1"
              >
                Clear Filters
              </button>
            </motion.div>
          )}

        </motion.div>
        
      </div>
    </div>
  );
};

export default Collections;
