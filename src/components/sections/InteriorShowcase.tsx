import React from 'react';
import { motion } from 'framer-motion';
import { Star, Users, Settings, Sparkles } from 'lucide-react';

const InteriorShowcase: React.FC = () => {
  const interiorImages = [
    {
      id: 1,
      src: "/images/seats.jpg",
      title: "Premium Seating",
      description: "Luxurious reclining seats with premium materials",
      icon: Star
    },
    {
      id: 2,
      src: "/images/seaats.jpg", 
      title: "Spacious Comfort",
      description: "Generous legroom and comfortable seating arrangement",
      icon: Users
    },
    {
      id: 3,
      src: "/images/seets.jpg",
      title: "Modern Amenities", 
      description: "Individual climate control and entertainment systems",
      icon: Settings
    },
    {
      id: 4,
      src: "/images/inside bus.jpg",
      title: "Luxury Interior",
      description: "Sophisticated design with premium finishes throughout",
      icon: Sparkles
    }
  ];

  return (
    <section className="py-20 bg-primary-medium">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold luxury-h1 mb-6">
            Step Inside <span className="luxury-h1">Comfort</span>
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto body-text">
            Experience the premium comfort and sophisticated design that makes every journey memorable
          </p>
        </motion.div>

        {/* Interior Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {interiorImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-accent-gold/20 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center mb-4">
                    <div className="bg-accent-gold/20 p-3 rounded-full backdrop-blur-sm mr-4">
                      <image.icon className="w-6 h-6 text-accent-gold" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{image.title}</h3>
                  </div>
                  
                  <p className="text-text-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    {image.description}
                  </p>
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent-gold/30 rounded-2xl transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteriorShowcase;