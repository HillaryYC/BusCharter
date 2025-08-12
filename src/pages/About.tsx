import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, Clock, MapPin, Heart } from 'lucide-react';

const About: React.FC = () => {

  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Every vehicle undergoes rigorous safety inspections and our drivers are professionally certified.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in luxury transportation with premium amenities and service.'
    },
    {
      icon: Heart,
      title: 'Customer Care',
      description: 'Your comfort and satisfaction are our priority. We go above and beyond for every client.'
    }
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-dark to-primary-medium">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold luxury-h1 mb-6"
          >
            About Another Motsatsi Investment
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-light max-w-3xl mx-auto leading-relaxed"
          >
            Delivering luxury charter bus experiences across Botswana and the region with unmatched 
            professionalism, safety, and comfort for over 15 years.
          </motion.p>
        </div>
      </section>


      {/* Our Story Section */}
      <section className="py-20 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold luxury-h1 mb-8">
                Our Story
              </h2>
              <div className="space-y-6 text-text-light leading-relaxed">
                <p>
                  Founded in 2009, Another Motsatsi Investment began with a simple vision: 
                  to provide luxury transportation that exceeds expectations. Starting with 
                  a single premium coach, we've grown into South Africa's most trusted 
                  charter bus service.
                </p>
                <p>
                  Our journey has been built on three pillars: unwavering commitment to safety, 
                  exceptional customer service, and continuous investment in our fleet and team. 
                  Today, we serve corporate clients, tourism operators, and VIP events across 
                  the country.
                </p>
                <p>
                  Every mile we drive, every client we serve, and every destination we reach 
                  reflects our dedication to making travel not just comfortable, but truly memorable.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="/images/baack.jpg"
                alt="Our luxury fleet"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent-gold/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-primary-medium">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold luxury-h1 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-text-light max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-2xl bg-primary-dark/50 hover:bg-primary-dark/70 transition-colors"
              >
                <value.icon className="w-12 h-12 text-accent-gold mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-4 text-white">{value.title}</h3>
                <p className="text-text-light leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
};

export default About;