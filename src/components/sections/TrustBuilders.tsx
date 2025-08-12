import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Calendar, Settings } from 'lucide-react';

const TrustBuilders: React.FC = () => {
  const reasons = [
    {
      icon: <Shield size={32} />,
      title: "Safe and Reliable",
      description: "Our buses are inspected regularly to make sure you're always in good hands."
    },
    {
      icon: <Users size={32} />,
      title: "Professional Drivers",
      description: "Friendly, experienced, and always on time — our drivers know how to get you where you need to go."
    },
    {
      icon: <Calendar size={32} />,
      title: "Easy Booking",
      description: "We handle all the planning, so you can focus on what matters."
    },
    {
      icon: <Settings size={32} />,
      title: "Custom Packages",
      description: "Every trip is different. We work with you to create a plan that fits your needs and budget."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="trust" className="py-20 bg-primary-medium">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="luxury-h2 mb-6 text-white">
            <span className="luxury-h1">Why Choose Us?</span>
          </h2>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-primary-dark/50 border border-[rgba(212,175,55,0.2)] rounded-2xl p-8 text-center shadow-xl backdrop-blur-sm hover:border-accent-gold/40 transition-all duration-300"
            >
              <div className="text-accent-gold mb-6 flex justify-center">
                {reason.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">
                {reason.title}
              </h3>
              <p className="text-text-light body-text">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBuilders;