import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope, faClock } from '@fortawesome/free-solid-svg-icons';

const Contact = () => {
  return (
    <div className="pt-24 pb-20 bg-brand-offwhite min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 mt-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif text-brand-brown mb-4"
          >
            Get in <span className="text-brand-gold italic">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-brand-brown-light max-w-xl mx-auto"
          >
            We are here to assist you with all your jewelry queries, custom designs, and appointment bookings.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-1/3 bg-brand-brown text-white p-10 rounded-sm shadow-xl"
          >
            <h3 className="text-2xl font-serif text-brand-gold mb-8 border-b border-brand-gold/30 pb-4">Contact Information</h3>
            
            <div className="space-y-8 font-sans">
              <div className="flex items-start gap-4">
                <FontAwesomeIcon icon={faLocationDot} className="text-brand-gold text-xl mt-1" />
                <div>
                  <h4 className="font-bold mb-1 uppercase tracking-wider text-xs text-brand-gold">Visit the Store</h4>
                  <p className="text-white/80 leading-relaxed text-sm">Gulab Chand Sarraf<br/>Main Market, Indergarh<br/>Madhya Pradesh, India</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <FontAwesomeIcon icon={faPhone} className="text-brand-gold text-xl mt-1" />
                <div>
                  <h4 className="font-bold mb-1 uppercase tracking-wider text-xs text-brand-gold">Call Us</h4>
                  <a href="tel:+919617225150" className="text-white/80 hover:text-brand-gold transition-colors block text-sm">+91 96172 25150</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FontAwesomeIcon icon={faEnvelope} className="text-brand-gold text-xl mt-1" />
                <div>
                  <h4 className="font-bold mb-1 uppercase tracking-wider text-xs text-brand-gold">Email Us</h4>
                  <a href="mailto:info@gulabchandsarraf.com" className="text-white/80 hover:text-brand-gold transition-colors block text-sm">info@gulabchandsarraf.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FontAwesomeIcon icon={faClock} className="text-brand-gold text-xl mt-1" />
                <div>
                  <h4 className="font-bold mb-1 uppercase tracking-wider text-xs text-brand-gold">Store Hours</h4>
                  <p className="text-white/80 text-sm leading-relaxed">Monday - Sunday<br/>10:30 AM - 8:30 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form & Map */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full lg:w-2/3"
          >
            <div className="bg-white p-8 md:p-10 shadow-lg border border-gray-100 mb-8 rounded-sm">
              <h3 className="text-2xl font-serif text-brand-brown mb-6">Send an Inquiry</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-brand-brown-light mb-2">Full Name</label>
                    <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-brand-gold transition-colors bg-transparent" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-brand-brown-light mb-2">Phone Number</label>
                    <input type="tel" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-brand-gold transition-colors bg-transparent" placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-xs uppercase tracking-widest text-brand-brown-light mb-2">Your Requirement</label>
                  <textarea rows="4" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-brand-gold transition-colors bg-transparent" placeholder="Tell us what you're looking for..."></textarea>
                </div>
                <button type="submit" className="bg-brand-brown text-white px-8 py-3 rounded-sm font-sans tracking-widest uppercase text-sm font-semibold hover:bg-brand-gold transition-colors w-full md:w-auto">
                  Submit Inquiry
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-gray-200 border border-gray-300 flex items-center justify-center rounded-sm">
              <p className="font-sans text-gray-500 font-medium">Google Maps Integration (Requires API Key)</p>
            </div>

          </motion.div>
        
        </div>
      </div>
    </div>
  );
};

export default Contact;
