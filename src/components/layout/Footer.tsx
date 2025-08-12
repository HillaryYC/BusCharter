import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <Facebook size={20} />, href: '#', label: 'Facebook' },
    { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
    { icon: <Linkedin size={20} />, href: '#', label: 'LinkedIn' },
    { icon: <Instagram size={20} />, href: '#', label: 'Instagram' }
  ];

  return (
    <footer className="bg-primary-dark border-t border-accent-gold/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="mb-8">
          {/* Company Info */}
          <div>
            <div className="luxury-h1 text-2xl mb-4">
              ANOTHER MOTSATSI INVESTMENT
            </div>
            <p className="text-text-light mb-6 body-text">
              Delivering premium transportation experiences since 2003. 
              Your journey, elevated to luxury standards.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-text-light">
                <Phone size={18} className="text-accent-gold" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-text-light">
                <Mail size={18} className="text-accent-gold" />
                <span>info@elitecharter.com</span>
              </div>
              <div className="flex items-center gap-3 text-text-light">
                <MapPin size={18} className="text-accent-gold" />
                <span>123 Luxury Lane, Premium City, PC 12345</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="text-text-light hover:text-accent-gold transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-accent-gold/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-muted text-sm">
            © 2024 ANOTHER MOTSATSI INVESTMENT. All rights reserved. Luxury transportation redefined.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;