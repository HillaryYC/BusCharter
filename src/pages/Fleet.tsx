import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Wifi, Coffee, Shield, Star, CheckCircle } from 'lucide-react';

const Fleet: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const fleetCategories = [
    { id: 'all', label: 'All Vehicles' },
    { id: 'executive', label: 'Executive Class' },
    { id: 'luxury', label: 'Luxury Tourism' },
    { id: 'vip', label: 'VIP Charter' }
  ];

  const vehicles = [
    {
      id: 1,
      name: 'Executive Business Coach',
      category: 'executive',
      image: '/images/marcopolo.jpg',
      capacity: '45-55 passengers',
      features: ['WiFi', 'Air Conditioning', 'Reclining Seats', 'USB Charging', 'Entertainment System'],
      description: 'Perfect for corporate events, conferences, and business travel. Features premium seating and professional amenities.',
    },
    {
      id: 2,
      name: 'Luxury Tourism Explorer',
      category: 'luxury',
      image: '/images/bus card.jpg',
      capacity: '40-50 passengers',
      features: ['Panoramic Windows', 'Climate Control', 'Premium Audio', 'Reading Lights', 'Refreshment Area'],
      description: 'Ideal for scenic tours and luxury travel experiences. Enhanced comfort for longer journeys.',
    },
    {
      id: 3,
      name: 'VIP Premium Charter',
      category: 'vip',
      image: '/images/bus in rain.jpg',
      capacity: '35-40 passengers',
      features: ['Leather Seating', 'Premium Bar', 'Individual Climate Control', 'Entertainment Screens', 'Luxury Restroom'],
      description: 'The ultimate in luxury transportation. Perfect for VIP events and exclusive group travel.',
    },
    {
      id: 4,
      name: 'Corporate Shuttle',
      category: 'executive',
      image: '/images/Corporate Shuttle1.jpg',
      capacity: '25-35 passengers',
      features: ['Business Seating', 'WiFi', 'Power Outlets', 'Climate Control', 'Quiet Operation'],
      description: 'Compact luxury for smaller groups and frequent corporate shuttles.',
    },
    {
      id: 5,
      name: 'Tourism Comfort',
      category: 'luxury',
      image: '/images/people boarding a bus.jpg',
      capacity: '40-45 passengers',
      features: ['Scenic Windows', 'Tour Guide System', 'Climate Control', 'Comfortable Seating', 'Storage'],
      description: 'Perfect for city tours and cultural excursions with enhanced viewing experience.',
    },
    {
      id: 6,
      name: 'Event Special',
      category: 'vip',
      image: '/images/people boarding a bus1.jpg',
      capacity: '30-35 passengers',
      features: ['Premium Interior', 'Bar Service', 'Entertainment', 'Mood Lighting', 'VIP Service'],
      description: 'Exclusive transportation for special events, weddings, and celebrations.',
    }
  ];

  const filteredVehicles = selectedCategory === 'all' 
    ? vehicles 
    : vehicles.filter(vehicle => vehicle.category === selectedCategory);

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
            Our Premium Fleet
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-light max-w-3xl mx-auto leading-relaxed"
          >
            Modern, safe, and luxurious vehicles designed for every type of journey
          </motion.p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-primary-medium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {fleetCategories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark'
                    : 'bg-primary-dark text-text-light hover:bg-primary-dark/80'
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="py-16 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            layout
            className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {filteredVehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary-medium rounded-2xl overflow-hidden shadow-2xl hover:shadow-accent-gold/10 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-accent-gold text-primary-dark px-3 py-1 rounded-full text-sm font-semibold">
                    {vehicle.category.charAt(0).toUpperCase() + vehicle.category.slice(1)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{vehicle.name}</h3>
                  <div className="flex items-center text-accent-gold mb-4">
                    <Users className="w-4 h-4 mr-2" />
                    <span className="text-sm">{vehicle.capacity}</span>
                  </div>
                  <p className="text-text-light text-sm mb-4 leading-relaxed">
                    {vehicle.description}
                  </p>
                  
                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-white font-semibold mb-2 text-sm">Key Features:</h4>
                    <div className="flex flex-wrap gap-2">
                      {vehicle.features.slice(0, 3).map((feature) => (
                        <span
                          key={feature}
                          className="bg-primary-dark text-accent-gold px-2 py-1 rounded text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                      {vehicle.features.length > 3 && (
                        <span className="text-text-muted text-xs">
                          +{vehicle.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Safety & Maintenance Section */}
      <section className="py-20 bg-primary-medium">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold luxury-h1 mb-6">
              Safety & Maintenance Standards
            </h2>
            <p className="text-xl text-text-light max-w-3xl mx-auto">
              Every vehicle in our fleet meets the highest safety and maintenance standards
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: 'Safety Certified',
                description: 'All vehicles undergo rigorous safety inspections and certifications'
              },
              {
                icon: CheckCircle,
                title: 'Regular Maintenance',
                description: 'Preventive maintenance performed by certified technicians'
              },
              {
                icon: Star,
                title: 'Premium Standards',
                description: 'Only the highest quality vehicles join our fleet'
              },
              {
                icon: Wifi,
                title: 'Modern Amenities',
                description: 'Latest technology and comfort features in every vehicle'
              }
            ].map((standard, index) => (
              <motion.div
                key={standard.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-xl bg-primary-dark/50 hover:bg-primary-dark/70 transition-colors"
              >
                <standard.icon className="w-12 h-12 text-accent-gold mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-3">{standard.title}</h3>
                <p className="text-text-light text-sm leading-relaxed">{standard.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default Fleet;