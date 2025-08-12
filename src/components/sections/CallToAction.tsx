import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Calendar } from 'lucide-react';

const CallToAction: React.FC = () => {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/busbootopen.jpg" 
          alt="Bus parked in airport background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-2xl shadow-black">
            Ready for Premium Transportation?
          </h2>
          <p className="text-xl mb-8 text-white drop-shadow-xl shadow-black body-text">
            Experience the difference that luxury, reliability, and professional service make. 
            Let us handle your transportation needs with elegance and precision.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-dark text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl flex items-center justify-center gap-2"
            >
              <Calendar size={20} />
              Contact Us
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <Phone size={20} /> 
              Call: (555) 123-4567
            </motion.button>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <ContactMethod 
              icon={<Phone size={24} />}
              title="Call Us"
              info="+267 123 4567"
              subtitle="24/7 Support"
            />
            <ContactMethod 
              icon={<Mail size={24} />}
              title="Email Us"
              info="info@anothermotsa.co.bw"
              subtitle="Quick Response"
            />
            <ContactMethod 
              icon={<Calendar size={24} />}
              title="Book Online"
              info="Get in Touch"
              subtitle="Real-time Availability"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface ContactMethodProps {
  icon: React.ReactNode;
  title: string;
  info: string;
  subtitle: string;
}

const ContactMethod: React.FC<ContactMethodProps> = ({ icon, title, info, subtitle }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="text-center p-4"
    >
      <div className="text-white drop-shadow-xl mb-2 flex justify-center">
        {icon}
      </div>
      <h3 className="font-bold text-white drop-shadow-xl mb-1">{title}</h3>
      <p className="font-semibold text-white drop-shadow-lg mb-1">{info}</p>
      <p className="text-sm text-white/90 drop-shadow-lg">{subtitle}</p>
    </motion.div>
  );
};

export default CallToAction;