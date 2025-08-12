import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Business Travel",
      description: "Get your team to meetings or events without the stress. Work, relax, or hold a quick strategy session on the go.",
      image: "/images/busparked in airport.jpg",
      icon: <Briefcase size={24} />
    },
    {
      title: "Luxury Travel",
      description: "Explore top destinations in comfort and style. Great for private group tours or out-of-town guests.",
      image: "/images/busincity.jpg",
      icon: <MapPin size={24} />
    },
    {
      title: "Event Transport",
      description: "Planning a big event? We make group travel easy for weddings, parties, corporate events, and more — with VIP-level service.",
      image: "/images/people boarding a bus.jpg",
      icon: <Calendar size={24} />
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

  return (
    <section id="services" className="py-20 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="luxury-h2 mb-6 text-white">
            <span className="luxury-h1">Who We Serve</span>
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  service: {
    title: string;
    description: string;
    image: string;
    icon: React.ReactNode;
  };
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.6, delay: index * 0.1 }
        }
      }}
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <div className="bg-primary-medium/50 border border-[rgba(212,175,55,0.2)] rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm hover:border-accent-gold/40 transition-all duration-300 h-full flex flex-col">
        {/* Image Section */}
        <div className="relative h-96 overflow-hidden">
          <motion.img 
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            loading="lazy"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent" />
          
          {/* Service Title Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-accent-gold">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white">{service.title}</h3>
            </div>
          </div>
        </div>
        
        {/* Content Section */}
        <div className="p-6 flex flex-col flex-grow">
          <p className="text-text-light body-text flex-grow">{service.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Services;