export interface FleetVehicle {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  capacity: string;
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