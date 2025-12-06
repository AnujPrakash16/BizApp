// src/data/bdata.js
export const BUSINESS_DATA = {
    name: "Sample Business",
    tagline: "Your Trusted Local Service",
    description: "We provide high-quality services to our community. With over 10 years of experience, we're committed to excellence and customer satisfaction.",
    
    contact: {
      phone: "+91 98765 43210",
      email: "info@samplebusiness.com",
      whatsapp: "+919876543210",
      address: "123 Main Street, Ranchi.Jarkhand,834001",
      coordinates: {
        latitude: 23.35,
        longitude: 85.33,
      }
    },
    
    hours: {
      weekdays: "9:00 AM - 8:00 PM",
      weekend: "10:00 AM - 6:00 PM",
      sunday: "Closed"
    },
    
    services: [
      {
        id: 1,
        title: "Service One",
        description: "High-quality service with professional expertise",
        price: "₹500",
        icon: "briefcase"
      },
      {
        id: 2,
        title: "Service Two",
        description: "Comprehensive solution for your needs",
        price: "₹800",
        icon: "star"
      },
      {
        id: 3,
        title: "Service Three",
        description: "Premium service with guaranteed results",
        price: "₹1200",
        icon: "heart"
      },
      {
        id: 4,
        title: "Service Four",
        description: "Specialized service for unique requirements",
        price: "₹1000",
        icon: "shield"
      }
    ],
    
    gallery: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800",
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
    ],
    
    social: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      twitter: "https://twitter.com"
    }
  };
  
  export default BUSINESS_DATA;