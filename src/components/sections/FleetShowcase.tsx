import React from 'react';
import { motion } from 'framer-motion';
import { Users, Wifi, Snowflake, Volume2, Coffee, CheckCircle, Bus, Star } from 'lucide-react';

const FleetShowcase: React.FC = () => {
  const fleet = [
    {
      id: 1,
      name: "Scania Viaggio",
      subtitle: "Premium European Engineering",
      description: "Combining Swedish power with luxury design, this coach delivers exceptional performance and executive-level comfort for the most demanding journeys.",
      image: "/images/Scania Viaggio.jpg",
      capacity: "48 Passengers",
      features: [
        "Scania Euro 6 engine",
        "Premium leather seating",
        "Advanced climate control",
        "Wi-Fi connectivity",
        "USB charging ports",
        "Entertainment system"
      ],
      idealFor: "Executive travel and long-distance comfort"
    },
    {
      id: 2,
      name: "Irizar i6S",
      subtitle: "Luxury Redefined",
      description: "The pinnacle of luxury coach travel with cutting-edge design, whisper-quiet operation, and unmatched passenger comfort for premium experiences.",
      image: "/images/Irizar i6S.jpg",
      capacity: "45 Passengers",
      features: [
        "Ultra-quiet operation",
        "Panoramic windows",
        "Individual climate zones",
        "Premium sound system",
        "Luxury restroom",
        "LED ambient lighting"
      ],
      idealFor: "VIP transport and luxury tourism"
    },
    {
      id: 3,
      name: "Touring Higer",
      subtitle: "Reliable Excellence",
      description: "Built for endurance and comfort, offering spacious interiors, robust performance, and dependable service for all your group transportation needs.",
      image: "/images/Touring Higer.jpg",
      capacity: "50 Passengers",
      features: [
        "Spacious interior design",
        "Extra legroom",
        "Powerful air conditioning",
        "Large luggage capacity",
        "Safety-first engineering",
        "Ergonomic seating"
      ],
      idealFor: "Group travel and touring"
    }
  ];

  const getFeatureIcon = (feature: string) => {
    if (feature.includes('passengers') || feature.includes('Seats')) return <Users size={16} />;
    if (feature.includes('WiFi') || feature.includes('charging')) return <Wifi size={16} />;
    if (feature.includes('air conditioning') || feature.includes('Climate')) return <Snowflake size={16} />;
    if (feature.includes('sound system') || feature.includes('Entertainment')) return <Volume2 size={16} />;
    if (feature.includes('refreshment') || feature.includes('restroom')) return <Coffee size={16} />;
    if (feature.includes('leather') || feature.includes('comfort')) return <CheckCircle size={16} />;
    return <Star size={16} />;
  };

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
    <section id="fleet" className="py-20 bg-primary-medium">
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
          <span className="luxury-h1">Ride with Confidence</span>
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto body-text">
            Our modern coaches are built for comfort, safety, and a smooth ride. You'll feel the difference the moment you step inside.
          </p>
        </motion.div>

        {/* Fleet Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {fleet.map((vehicle, index) => (
            <FleetCard key={vehicle.id} vehicle={vehicle} index={index} getFeatureIcon={getFeatureIcon} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface FleetCardProps {
  vehicle: {
    id: number;
    name: string;
    subtitle: string;
    description: string;
    image: string;
    capacity: string;
    features: string[];
    idealFor: string;
  };
  index: number;
  getFeatureIcon: (feature: string) => React.ReactNode;
}

const FleetCard: React.FC<FleetCardProps> = ({ vehicle, index, getFeatureIcon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80, scale: 0.8 }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: { 
          duration: 0.8, 
          delay: index * 0.2,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      }}
      exit={{ 
        opacity: 0, 
        y: -50, 
        scale: 0.9,
        transition: { duration: 0.5 }
      }}
      viewport={{ once: false, margin: "-100px" }}
      className="cursor-pointer"
    >
      <div className="relative bg-primary-dark/30 border border-[rgba(212,175,55,0.2)] rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm transition-all duration-300 h-[32rem]">
        {/* Background Image */}
        <img 
          src={vehicle.image}
          alt={vehicle.name}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/30 to-primary-dark/10" />
        
        {/* Capacity Badge */}
        <motion.div 
          className="absolute top-4 right-4 z-20"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ 
            opacity: 1, 
            x: 0,
            transition: { delay: index * 0.2 + 0.3, duration: 0.5 }
          }}
          viewport={{ once: false }}
        >
          <div className="bg-accent-gold/90 text-primary-dark px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm">
            {vehicle.capacity}
          </div>
        </motion.div>
        
        {/* Main Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
          <motion.div 
            className="text-center mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ 
              opacity: 1, 
              y: 0,
              transition: { delay: index * 0.2 + 0.4, duration: 0.6 }
            }}
            viewport={{ once: false }}
          >
            <h3 className="text-3xl font-bold text-white mb-2 font-montserrat">{vehicle.name}</h3>
            <p className="text-accent-gold text-lg font-semibold">{vehicle.subtitle}</p>
            <p className="text-text-light text-sm mt-2 opacity-90">{vehicle.idealFor}</p>
          </motion.div>
        </div>
        
      </div>
    </motion.div>
  );
};

export default FleetShowcase;