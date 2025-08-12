# 🏆 **LUXURY CHARTER BUS WEBSITE - COMPLETE BUILD SPECIFICATION**

## 📋 **PROJECT OVERVIEW**

**What We're Building:** A premium charter bus company website targeting corporate clients and high-end tourism, featuring actual fleet photography with luxury aesthetics and smooth animations.

**Timeline:** 3 weeks (21 days)  
**Tech Stack:** React 18 + TypeScript + Tailwind CSS + Framer Motion  
**Target Users:** Corporate event planners, tourism agencies, executive travelers

---

## 🎨 **DESIGN SYSTEM SPECIFICATION**

### **Color Palette:**
```css
:root {
  --primary-dark: #0f172a;      /* Midnight blue */
  --primary-medium: #1e293b;    /* Slate 800 */
  --accent-gold: #d4af37;       /* Luxury gold */
  --accent-gold-light: #f7dc6f; /* Light gold */
  --white: #ffffff;
  --text-light: #cbd5e1;        /* Slate 300 */
  --text-muted: #64748b;        /* Slate 500 */
  --border-subtle: rgba(212, 175, 55, 0.2);
}
```

### **Typography System:**
```css
/* Install: Montserrat (headers) + Inter (body) */
.luxury-h1 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: clamp(2.5rem, 5vw, 4rem);
  background: linear-gradient(135deg, #d4af37 0%, #f7dc6f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.luxury-h2 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: clamp(2rem, 4vw, 3rem);
}

.body-text {
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem;
  line-height: 1.7;
}
```

---

## 🏗️ **COMPLETE COMPONENT ARCHITECTURE**

### **File Structure:**
```
src/
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── FleetShowcase.tsx
│   │   ├── Services.tsx
│   │   ├── TrustBuilders.tsx
│   │   └── CallToAction.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Counter.tsx
├── hooks/
│   └── useInView.ts
├── types/
│   └── index.ts
└── data/
    └── fleet.ts
```

---

## 🧩 **DETAILED COMPONENT SPECIFICATIONS**

### **1. NAVIGATION COMPONENT**
```typescript
// components/layout/Navigation.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

interface NavigationProps {}

const Navigation: React.FC<NavigationProps> = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Our Fleet', href: '#fleet' },
    { label: 'Corporate Services', href: '#services' },
    { label: 'Tourism Packages', href: '#tourism' },
    { label: 'About Us', href: '#about' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-primary-dark/95 backdrop-blur-md border-b border-accent-gold/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold luxury-h1"
        >
          EliteCharter
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              whileHover={{ y: -2 }}
              className="text-text-light hover:text-accent-gold transition-colors font-medium"
            >
              {item.label}
            </motion.a>
          ))}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark px-6 py-2 rounded-full font-semibold shadow-lg"
          >
            Get Quote
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary-medium border-t border-accent-gold/20"
          >
            <div className="px-6 py-4 space-y-4">
              {navItems.map((item) => (
                
                  key={item.label}
                  href={item.href}
                  className="block text-text-light hover:text-accent-gold transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button className="w-full bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark px-6 py-2 rounded-full font-semibold">
                Get Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
```

### **2. HERO SECTION**
```typescript
// components/sections/Hero.tsx
import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 0.3], ['0%', '50%']);

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 via-primary-medium/70 to-accent-gold/20 z-10" />
        <img 
          src="/images/hero-luxury-bus.jpg" // Your actual fleet photo
          alt="Luxury charter bus"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Hero Content */}
      <motion.div 
        style={{ y: textY }}
        className="relative z-20 text-center max-w-5xl mx-auto px-6"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="luxury-h1 mb-6 leading-tight"
        >
          Premium Transportation
          <span className="block text-white">
            Elevated Experience
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-2xl mb-8 text-text-light max-w-3xl mx-auto body-text"
        >
          Experience transportation redefined. Our luxury fleet delivers unmatched comfort, 
          reliability, and elegance for corporate events and exclusive travel experiences.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-2 shadow-xl"
          >
            Explore Our Fleet <ArrowRight size={20} />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-accent-gold/50 px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm hover:bg-accent-gold/10 transition-colors text-white"
          >
            <Phone size={20} className="inline mr-2" />
            Request Quote
          </motion.button>
        </motion.div>
      </motion.div>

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
```

### **3. FLEET SHOWCASE COMPONENT**
```typescript
// components/sections/FleetShowcase.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, Users, Star, Wifi, Coffee, Shield } from 'lucide-react';

interface FleetVehicle {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  capacity: string;
  features: string[];
  idealFor: string;
  price?: string;
}

const FleetShowcase: React.FC = () => {
  const [activeFleet, setActiveFleet] = useState(0);

  const fleet: FleetVehicle[] = [
    {
      id: 1,
      name: "Executive Class",
      subtitle: "Boardroom Comfort on Wheels",
      description: "Premium leather seating, individual climate control, and business amenities designed for the discerning corporate traveler.",
      image: "/images/executive-bus-interior.jpg", // Your actual photos
      capacity: "28 Passengers",
      features: ["Reclining Leather Seats", "WiFi & Power Outlets", "Premium Sound System", "Climate Control", "Refreshment Bar"],
      idealFor: "Corporate Events, Executive Meetings, Airport Transfers"
    },
    {
      id: 2,
      name: "Luxury Tourism Coach",
      subtitle: "Discover Destinations in Style",
      description: "Panoramic windows, premium comfort features, and luxury amenities for unforgettable sightseeing experiences.",
      image: "/images/tourism-bus-exterior.jpg",
      capacity: "45 Passengers",
      features: ["Panoramic Windows", "Luxury Seating", "Entertainment System", "Restroom Facilities", "Tour Guide Systems"],
      idealFor: "Tourism Groups, Sightseeing Tours, Multi-day Trips"
    },
    {
      id: 3,
      name: "VIP Charter",
      subtitle: "Ultimate Luxury Experience",
      description: "The pinnacle of charter transportation with white-glove service, premium amenities, and personalized attention.",
      image: "/images/vip-bus-interior.jpg",
      capacity: "24 Passengers",
      features: ["Premium Leather Interior", "Individual Entertainment", "Luxury Restroom", "Mood Lighting", "Concierge Service"],
      idealFor: "VIP Events, Luxury Tours, Special Occasions"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="fleet" className="py-20 bg-primary-medium">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="luxury-h2 mb-6 text-white">
            Our <span className="luxury-h1">Premium Fleet</span>
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto body-text">
            Every vehicle in our fleet represents the pinnacle of comfort, safety, and luxury. 
            Choose the perfect coach for your unique transportation needs.
          </p>
        </motion.div>

        {/* Fleet Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-primary-dark/50 p-2 rounded-full flex gap-2 backdrop-blur-sm">
            {fleet.map((bus, index) => (
              <button
                key={bus.id}
                onClick={() => setActiveFleet(index)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeFleet === index 
                    ? 'bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark' 
                    : 'text-text-light hover:text-white'
                }`}
              >
                {bus.name}
              </button>
            ))}
          </div>
        </div>

        {/* Active Fleet Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFleet}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Fleet Details */}
            <div className="order-2 lg:order-1">
              <motion.h3 
                variants={itemVariants}
                className="text-3xl font-bold mb-4 text-white"
              >
                {fleet[activeFleet].name}
              </motion.h3>
              
              <motion.p 
                variants={itemVariants}
                className="text-xl text-accent-gold mb-6"
              >
                {fleet[activeFleet].subtitle}
              </motion.p>
              
              <motion.p 
                variants={itemVariants}
                className="text-text-light text-lg mb-8 body-text"
              >
                {fleet[activeFleet].description}
              </motion.p>
              
              {/* Specs Card */}
              <motion.div 
                variants={itemVariants}
                className="bg-primary-dark/30 border border-border-subtle p-6 rounded-xl mb-8 backdrop-blur-sm"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Bus className="text-accent-gold" size={24} />
                  <span className="text-lg font-semibold text-white">
                    {fleet[activeFleet].capacity}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {fleet[activeFleet].features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-accent-gold rounded-full" />
                      <span className="text-text-light">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="mb-8">
                <h4 className="font-semibold mb-2 text-accent-gold">Ideal For:</h4>
                <p className="text-text-light">{fleet[activeFleet].idealFor}</p>
              </motion.div>

              <motion.button 
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark px-8 py-3 rounded-full font-semibold shadow-lg"
              >
                Book This Fleet
              </motion.button>
            </div>

            {/* Fleet Image */}
            <div className="order-1 lg:order-2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl"
              >
                <img 
                  src={fleet[activeFleet].image}
                  alt={fleet[activeFleet].name}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 to-transparent" />
                
                {/* Luxury Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-accent-gold text-primary-dark px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                    <Star size={16} className="fill-current" />
                    Premium
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default FleetShowcase;
```

### **4. SERVICES COMPONENT**
```typescript
// components/sections/Services.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, Users, ArrowRight } from 'lucide-react';

interface Service {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  targetAudience: string;
  icon: React.ReactNode;
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: "Executive Corporate Transport",
      subtitle: "Boardroom-Level Comfort",
      description: "Seamless corporate travel with executive-level service for conferences, meetings, and high-level business events.",
      image: "/images/corporate-service.jpg",
      highlights: ["Executive Amenities", "Reliable Scheduling", "Professional Drivers", "Corporate Accounts"],
      targetAudience: "Corporate Executives",
      icon: <Briefcase size={24} />
    },
    {
      title: "Luxury Tourism Experiences",
      subtitle: "Premium Destination Travel",
      description: "Curated luxury tours combining premium transportation with exclusive access to remarkable destinations.",
      image: "/images/tourism-service.jpg",
      highlights: ["Luxury Comfort", "Expert Guides", "Scenic Routes", "Custom Itineraries"],
      targetAudience: "High-End Tourists",
      icon: <MapPin size={24} />
    },
    {
      title: "VIP Event Transportation",
      subtitle: "White-Glove Service",
      description: "Make special occasions unforgettable with premium transportation and meticulous attention to detail.",
      image: "/images/vip-service.jpg",
      highlights: ["Custom Branding", "Event Coordination", "Flexible Timing", "Concierge Service"],
      targetAudience: "Event Planners",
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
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
            Premium <span className="luxury-h1">Services</span>
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto body-text">
            Tailored transportation solutions for discerning clients. From corporate executives 
            to luxury tourists, we deliver excellence that exceeds expectations.
          </p>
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

// Service Card Component
interface ServiceCardProps {
  service: Service;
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
      <div className="bg-primary-medium/50 border border-border-subtle rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm hover:border-accent-gold/40 transition-all duration-300">
        {/* Image Section */}
        <div className="relative h-64 overflow-hidden">
          <motion.img 
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent" />
          
          {/* Target Audience Badge */}
          <div className="absolute top-4 right-4">
            <div className="bg-accent-gold text-primary-dark px-3 py-1 rounded-full text-sm font-semibold">
              {service.targetAudience}
            </div>
          </div>
          
          {/* Service Title Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="text-accent-gold">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white">{service.title}</h3>
            </div>
            <p className="text-accent-gold font-semibold">{service.subtitle}</p>
          </div>
        </div>
        
        {/* Content Section */}
        <div className="p-6">
          <p className="text-text-light mb-6 body-text">{service.description}</p>
          
          {/* Highlights */}
          <div className="space-y-2 mb-6">
            {service.highlights.map((highlight, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-text-light">
                <div className="w-1.5 h-1.5 bg-accent-gold rounded-full" />
                {highlight}
              </div>
            ))}
          </div>
          
          {/* CTA Button */}
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark py-3 rounded-xl font-semibold flex items-center justify-center gap-2 group-hover:shadow-lg transition-shadow"
          >
            Learn More <ArrowRight size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default Services;
```

### **5. TRUST BUILDERS COMPONENT**
```typescript
// components/sections/TrustBuilders.tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, Clock, Star } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface CounterProps {
  end: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

interface TestimonialProps {
  name: string;
  title: string;
  company: string;
  text: string;
  rating: number;
  avatar: string;
}

const TrustBuilders: React.FC = () => {
  const counters = [
    { end: 20, label: "Years of Premium Service", suffix: "+" },
    { end: 500, label: "Corporate Clients", suffix: "+" },
    { end: 50, label: "Luxury Vehicles", suffix: "+" },
    { end: 100, label: "Safety Rating", suffix: "%" }
  ];

  const testimonials: TestimonialProps[] = [
    {
      name: "Jennifer Walsh",
      title: "Senior Event Planner",
      company: "Global Events Inc.",
      text: "Their executive fleet transformed our corporate retreat. Professional service, luxurious amenities, and flawless execution every time.",
      rating: 5,
      avatar: "/images/testimonial-1.jpg"
    },
    {
      name: "Robert Chen",
      title: "Tourism Director",
      company: "Premium Tours Ltd.",
      text: "The luxury coaches elevate our high-end tour packages. Our clients consistently rate the transportation as a highlight of their experience.",
      rating: 5,
      avatar: "/images/testimonial-2.jpg"
    },
    {
      name: "Sarah Martinez",
      title: "Corporate Travel Manager",
      company: "Tech Solutions Corp",
      text: "Reliability, comfort, and professionalism - they deliver on every promise. Our executives won't travel any other way.",
      rating: 5,
      avatar: "/images/testimonial-3.jpg"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-primary-medium">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="luxury-h2 mb-6 text-white">
            Trusted by <span className="luxury-h1">Professionals</span>
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto body-text">
            Our commitment to luxury and excellence has earned the trust of corporate executives, 
            event planners, and tourism professionals worldwide.
          </p>
        </motion.div>

        {/* Trust Badges */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          <TrustBadge icon={<Shield size={32} />} title="DOT Certified" desc="100% Safety Compliance" />
          <TrustBadge icon={<Award size={32} />} title="5-Star Rating" desc="Consistent Excellence" />
          <TrustBadge icon={<Users size={32} />} title="500+" desc="Satisfied Corporate Clients" />
          <TrustBadge icon={<Clock size={32} />} title="20+ Years" desc="Premium Service Experience" />
        </div>

        {/* Animated Counters */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {counters.map((counter, index) => (
            <AnimatedCounter key={index} {...counter} />
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Trust Badge Component
interface TrustBadgeProps {
  icon:```typescript
// Trust Badge Component (continued)
interface TrustBadgeProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const TrustBadge: React.FC<TrustBadgeProps> = ({ icon, title, desc }) => {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="bg-gradient-to-br from-accent-gold to-accent-gold-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-dark">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-text-muted">{desc}</p>
    </motion.div>
  );
};

// Animated Counter Component
const AnimatedCounter: React.FC<CounterProps> = ({ end, label, suffix = "", prefix = "" }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = end / steps;
      const stepDuration = duration / steps;

      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [inView, end]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center bg-primary-dark/30 border border-border-subtle p-6 rounded-xl backdrop-blur-sm"
    >
      <div className="text-4xl font-bold text-accent-gold mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="text-text-light font-medium">{label}</div>
    </motion.div>
  );
};

// Testimonial Card Component
const TestimonialCard: React.FC<{ testimonial: TestimonialProps; index: number }> = ({ testimonial, index }) => {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-primary-dark/30 border border-border-subtle p-6 rounded-xl backdrop-blur-sm"
    >
      {/* Star Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={16} className="fill-accent-gold text-accent-gold" />
        ))}
      </div>
      
      {/* Testimonial Text */}
      <p className="text-text-light mb-6 italic body-text">"{testimonial.text}"</p>
      
      {/* Author Info */}
      <div className="flex items-center gap-3">
        <img 
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-accent-gold/30"
        />
        <div>
          <div className="font-semibold text-white">{testimonial.name}</div>
          <div className="text-sm text-text-muted">{testimonial.title}</div>
          <div className="text-sm text-accent-gold">{testimonial.company}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default TrustBuilders;
```

### **6. CALL TO ACTION COMPONENT**
```typescript
// components/sections/CallToAction.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, ArrowRight, Calendar } from 'lucide-react';

const CallToAction: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-accent-gold via-accent-gold-light to-accent-gold">
      <div className="max-w-4xl mx-auto text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-dark">
            Ready for Premium Transportation?
          </h2>
          <p className="text-xl mb-8 text-primary-medium body-text">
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
              Get Instant Quote
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-primary-dark text-primary-dark px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-dark/10 transition-colors flex items-center justify-center gap-2"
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
              info="(555) 123-4567"
              subtitle="24/7 Support"
            />
            <ContactMethod 
              icon={<Mail size={24} />}
              title="Email Us"
              info="info@elitecharter.com"
              subtitle="Quick Response"
            />
            <ContactMethod 
              icon={<Calendar size={24} />}
              title="Book Online"
              info="Instant Quotes"
              subtitle="Real-time Availability"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Contact Method Component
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
      <div className="text-primary-dark mb-2">
        {icon}
      </div>
      <h3 className="font-bold text-primary-dark mb-1">{title}</h3>
      <p className="font-semibold text-primary-medium mb-1">{info}</p>
      <p className="text-sm text-primary-medium/70">{subtitle}</p>
    </motion.div>
  );
};

export default CallToAction;
```

### **7. FOOTER COMPONENT**
```typescript
// components/layout/Footer.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Twitter, LinkedIn, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const footerLinks = {
    fleet: ['Executive Class', 'Luxury Tourism Coach', 'VIP Charter', 'Custom Solutions'],
    services: ['Corporate Charter', 'Tourism Packages', 'VIP Events', 'Airport Transfers'],
    company: ['About Us', 'Safety Standards', 'Fleet Specifications', 'Careers'],
    support: ['Contact Us', 'Get Quote', 'FAQ', 'Terms of Service']
  };

  const socialLinks = [
    { icon: <Facebook size={20} />, href: '#', label: 'Facebook' },
    { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
    { icon: <LinkedIn size={20} />, href: '#', label: 'LinkedIn' },
    { icon: <Instagram size={20} />, href: '#', label: 'Instagram' }
  ];

  return (
    <footer className="bg-primary-dark border-t border-accent-gold/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="luxury-h1 text-2xl mb-4">
              EliteCharter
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

          {/* Fleet Links */}
          <div>
            <h4 className="font-semibold mb-4 text-accent-gold">Our Fleet</h4>
            <ul className="space-y-2">
              {footerLinks.fleet.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-text-light hover:text-accent-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold mb-4 text-accent-gold">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-text-light hover:text-accent-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-4 text-accent-gold">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-text-light hover:text-accent-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-accent-gold/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-muted text-sm">
            © 2024 EliteCharter. All rights reserved. Luxury transportation redefined.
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
```

### **8. CUSTOM HOOKS**
```typescript
// hooks/useInView.ts
import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useInView = (options: UseInViewOptions = {}) => {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = true } = options;
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!triggerOnce) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  return [ref, inView] as const;
};
```

### **9. TYPE DEFINITIONS**
```typescript
// types/index.ts
export interface FleetVehicle {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  capacity: string;
  features: string[];
  idealFor: string;
  price?: string;
  category: 'executive' | 'tourism' | 'vip';
}

export interface Service {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  targetAudience: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  name: string;
  title: string;
  company: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
}
```

### **10. MAIN APP COMPONENT**
```typescript
// App.tsx
import React from 'react';
import Navigation from './components/layout/Navigation';
import Hero from './components/sections/Hero';
import FleetShowcase from './components/sections/FleetShowcase';
import Services from './components/sections/Services';
import TrustBuilders from './components/sections/TrustBuilders';
import CallToAction from './components/sections/CallToAction';
import Footer from './components/layout/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary-dark text-white overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <FleetShowcase />
        <Services />
        <TrustBuilders />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default App;
```

---

## 🎯 **IMPLEMENTATION SCHEDULE**

### **Week 1: Foundation (Days 1-7)**
**Day 1-2: Project Setup**
```bash
# Initialize React + TypeScript project
npx create-react-app luxury-charter --template typescript
cd luxury-charter

# Install dependencies
npm install framer-motion tailwindcss lucide-react
npm install -D @types/react @types/react-dom

# Setup Tailwind CSS
npx tailwindcss init -p
```

**Day 3-4: Design System & Navigation**
- Implement color palette and typography
- Build Navigation component with mobile menu
- Setup responsive layout system

**Day 5-7: Hero Section**
- Create Hero component with parallax effect
- Implement smooth scroll animations
- Add responsive image optimization

### **Week 2: Core Features (Days 8-14)**
**Day 8-10: Fleet Showcase**
- Build interactive fleet selector
- Implement 3D hover effects
- Add image lazy loading

**Day 11-12: Services Section**
- Create service cards with hover animations
- Implement staggered entrance animations
- Add responsive grid layout

**Day 13-14: Trust Builders**
- Build animated counters
- Create testimonial carousel
- Add trust badges with icons

### **Week 3: Polish & Deploy (Days 15-21)**
**Day 15-17: CTA & Footer**
- Implement Call-to-Action section
- Build comprehensive footer
- Add contact forms

**Day 18-19: Optimization**
- Image optimization and lazy loading
- Performance testing and improvements
- Cross-browser compatibility testing

**Day 20-21: Final Integration**
- Content integration with your photos
- Final responsive testing
- Deployment setup

---

## 📦 **PACKAGE.JSON DEPENDENCIES**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.4",
    "lucide-react": "^0.263.1",
    "react-hook-form": "^7.47.0",
    "@tailwindcss/forms": "^0.5.6"
  },
  "devDependencies": {
    "@types/react": "^18.2.22",
    "@types/react-dom": "^18.2.7",
    "tailwindcss": "^3.3.3",
    "autoprefixer": "^10.4.15",
    "postcss": "^8.4.29"
  }
}
```

---

## 🔧 **TAILWIND CONFIG**
```javascript
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#0f172a',
        'primary-medium': '#1e293b',
        'accent-gold': '#d4af37',
        'accent-gold-light': '#f7dc6f',
        'text-light': '#cbd5e1',
        'text-muted': '#64748b',
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
```

---

## 🚀 **DEPLOYMENT CHECKLIST**

### **Pre-Deployment:**
- [ ] All images optimized (WebP format, multiple sizes)
- [ ] Performance audit with Lighthouse (90+ scores)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Mobile responsiveness testing
- [ ] Accessibility audit (WCAG 2.1 AA compliance)
- [ ] SEO optimization (meta tags, structured data)

### **Deployment Options:**
1. **Netlify** (Recommended for simplicity)
2. **Vercel** (Great for React apps)
3. **AWS S3 + CloudFront** (Enterprise option)

### **Post-Deployment:**
- [ ] Google Analytics integration
- [ ] Contact form functionality
- [ ] SSL certificate verification
- [ ] Performance monitoring setup

---

This complete specification gives you everything needed to build a luxury charter bus website that will impress corporate clients and high-end tourists. Each component is production-ready and follows modern React best practices with TypeScript for reliability.

**Ready to start building?** I recommend beginning with the project setup and design system (Week 1, Days 1-2) and building component by component following this specification.