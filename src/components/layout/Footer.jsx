import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faLocationDot, faPhone, faEnvelope, faClock } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  return (
    <footer className="bg-brand-brown text-brand-offwhite">
      {/* Top Banner */}
      <div className="bg-brand-gold py-6 px-4">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <h3 className="font-serif text-xl md:text-2xl text-white">Experience Royal Craftsmanship in Indergarh</h3>
          <a
            href="https://wa.me/919617225150"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-brand-gold px-6 py-3 rounded font-sans tracking-widest uppercase hover:bg-brand-offwhite transition-colors text-sm font-semibold"
          >
            Schedule a Video Call
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-4 mb-4">
             <img src="/logo.png" alt="Gulab Chand Sarraf Logo" className="w-16 h-16 rounded-sm object-cover border border-brand-gold/30 shadow-lg" />
             <h2 className="font-serif text-2xl lg:text-3xl text-brand-gold leading-tight">Gulab Chand<br/>Sarraf</h2>
          </div>
          <p className="font-sans text-brand-offwhite/80 leading-relaxed mb-6 text-sm">
            Crafting timeless elegance and preserving trust for generations. We specialize in high-quality gold, diamond, and traditional Indian bridal jewelry.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all">
              <FontAwesomeIcon icon={faYoutube} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-xl text-brand-gold mb-6 border-b border-brand-gold/30 pb-2 inline-block">Quick Links</h4>
          <ul className="space-y-3 font-sans text-sm">
            <li><Link to="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
            <li><Link to="/collections" className="hover:text-brand-gold transition-colors">All Collections</Link></li>
            <li><Link to="/bridal" className="hover:text-brand-gold transition-colors">Bridal Jewelry</Link></li>
            <li><Link to="/about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Collections */}
        <div>
          <h4 className="font-serif text-xl text-brand-gold mb-6 border-b border-brand-gold/30 pb-2 inline-block">Our Purity</h4>
          <ul className="space-y-3 font-sans text-sm">
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div> 100% BIS Hallmarked Gold</li>
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div> Certified Diamonds</li>
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div> Lifetime Exchange</li>
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div> Transparent Billing</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif text-xl text-brand-gold mb-6 border-b border-brand-gold/30 pb-2 inline-block">Visit Us</h4>
          <ul className="space-y-4 font-sans text-sm">
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faLocationDot} className="text-brand-gold mt-1" />
              <span>Gulab Chand Sarraf,<br/>Indergarh, Madhya Pradesh, India</span>
            </li>
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faPhone} className="text-brand-gold mt-1" />
              <a href="tel:+919617225150" className="hover:text-brand-gold transition-colors">+91 96172 25150</a>
            </li>
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faEnvelope} className="text-brand-gold mt-1" />
              <a href="mailto:info@gulabchandsarraf.com" className="hover:text-brand-gold transition-colors">info@gulabchandsarraf.com</a>
            </li>
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faClock} className="text-brand-gold mt-1" />
              <span>Mon - Sun: 10:30 AM - 8:30 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-brown-light py-6 text-center font-sans text-xs text-brand-offwhite/50">
        <p>&copy; {new Date().getFullYear()} Gulab Chand Sarraf. All Rights Reserved.</p>
        <p className="mt-1">Designed for Premium Conversion.</p>
      </div>
    </footer>
  );
};

export default Footer;
