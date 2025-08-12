import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [currentMobileImage, setCurrentMobileImage] = useState(0);

  const heroImages = [
    {
      src: "/images/Nice Hero Image.jpg",
      alt: "Luxury charter bus - Premium transportation"
    },
    {
      src: "/images/busparked in airport.jpg",
      alt: "Bus parked at airport - Professional service"
    },
    {
      src: "/images/hero sec.jpg",
      alt: "Hero section bus - Executive travel"
    }
  ];

  const mobileHeroImages = [
    {
      src: "/images/front of a bus.jpg",
      alt: "Front view of luxury charter bus"
    },
    {
      src: "/images/Nice Hero Image.jpg",
      alt: "Luxury charter bus - Premium transportation"
    }
  ];

  useEffect(() => {
    const desktopInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 10000); // Change image every 10 seconds

    return () => clearInterval(desktopInterval);
  }, [heroImages.length]);

  useEffect(() => {
    const mobileInterval = setInterval(() => {
      setCurrentMobileImage((prev) => (prev + 1) % mobileHeroImages.length);
    }, 8000); // Change mobile image every 8 seconds

    return () => clearInterval(mobileInterval);
  }, [mobileHeroImages.length]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images Slideshow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 via-primary-medium/70 to-accent-gold/20 z-10" />
        
        {/* Desktop Slideshow */}
        <div className="hidden md:block absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={heroImages[currentImage].src}
              alt={heroImages[currentImage].alt}
              className="w-full h-full object-cover"
              loading={currentImage === 0 ? "eager" : "lazy"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </AnimatePresence>
        </div>
        
        {/* Mobile-only slideshow */}
        <div className="md:hidden absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={`mobile-${currentMobileImage}`}
              src={mobileHeroImages[currentMobileImage].src}
              alt={mobileHeroImages[currentMobileImage].alt}
              className="w-full h-full object-cover"
              loading={currentMobileImage === 0 ? "eager" : "lazy"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 text-center max-w-5xl mx-auto px-6">
        <motion.h1 
          initial={{ 
            opacity: 0, 
            y: window.innerWidth < 768 ? 0 : 20,
            x: window.innerWidth < 768 ? 100 : 0
          }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="hero-title mb-6 leading-tight"
        >
          Travel Far, Relax More
        </motion.h1>
        
        <motion.p 
          initial={{ 
            opacity: 0, 
            y: window.innerWidth < 768 ? 0 : 15,
            x: window.innerWidth < 768 ? 80 : 0
          }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="text-xl md:text-2xl mb-12 text-text-light max-w-3xl mx-auto body-text"
        >
          Whether it's a business trip, airport transfer, or a special event, our executive buses are here to get you there on time — comfortably and stress-free.
        </motion.p>

        <motion.div 
          initial={{ 
            opacity: 0, 
            y: window.innerWidth < 768 ? 0 : 15,
            x: window.innerWidth < 768 ? 60 : 0
          }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="flex justify-center items-center"
        >
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{ 
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              },
              type: "tween", 
              duration: 0.1 
            }}
            className="border-2 border-accent-gold/50 px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm hover:bg-accent-gold/10 transition-colors text-white flex items-center gap-2"
          >
            Our Fleet <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>

      {/* Image Indicators */}
   

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <ChevronDown size={32} className="text-accent-gold/70" />
      </motion.div>
    </section>
  );
};

export default Hero;