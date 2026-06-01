"use client";

import { motion, useInView } from "framer-motion";
import { 
  Scissors, 
  Palette, 
  Flower, 
  Star, 
  MapPin, 
  Phone, 
  Mail 
} from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const siteData = {
  name: "HairFlix Salon",
  phone: "079 1234",
  address: "Ahmedabad, Gujarat",
  navigation: [
    {"label":"Home","href":"/"},
    {"label":"About","href":"/about"},
    {"label":"Services","href":"/services"},
    {"label":"Contact","href":"/contact"}
  ],
  hero: {
    headline: "Redefine Your Style, Transform Your Confidence",
    subheadline: "HairFlix brings Ahmedabad's most innovative styling experience to life. Discover a personalized transformation that reflects your unique personality and urban sophistication.",
    cta: "Book Your Transformation",
    ctaSecondary: "View Our Gallery"
  },
  services: {
    title: "Your Style, Our Canvas",
    items: [
      {
        icon: "💇‍♀️",
        title: "Women's Haircut",
        description: "Precision cutting that frames your face and complements your personal aesthetic"
      },
      {
        icon: "💇‍♂️",
        title: "Men's Grooming",
        description: "Contemporary styles that balance professional polish and individual character"
      },
      {
        icon: "🎨",
        title: "Color Transformation",
        description: "Artful coloring techniques that enhance your natural beauty"
      },
      {
        icon: "💆",
        title: "Hair Treatments",
        description: "Revitalizing treatments that restore shine and health"
      }
    ]
  }
};

export default function Page() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="bg-[#fefcfa] min-h-screen text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-[#be185d]">
            HairFlix
          </Link>
          <div className="space-x-4 hidden md:flex">
            {siteData.navigation.map((item) => (
              <Link 
                key={item.href} 
                href={item.href} 
                className="text-gray-700 hover:text-[#be185d] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-24 pb-16 container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-[#be185d] mb-4">
            {siteData.hero.headline}
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {siteData.hero.subheadline}
          </p>
          <div className="flex space-x-4">
            <Link 
              href="/book" 
              className="bg-[#be185d] text-white px-6 py-3 rounded-full hover:bg-[#9d1b4e] transition-colors"
            >
              {siteData.hero.cta}
            </Link>
            <Link 
              href="/gallery" 
              className="border border-[#be185d] text-[#be185d] px-6 py-3 rounded-full hover:bg-[#be185d]/10 transition-colors"
            >
              {siteData.hero.ctaSecondary}
            </Link>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="hidden md:block"
        >
          <div className="bg-[#be185d]/10 rounded-xl p-8">
            <div className="aspect-square bg-gray-200 rounded-xl"></div>
          </div>
        </motion.div>
      </header>

      {/* Services Section */}
      <section ref={ref} className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] font-bold text-center mb-12 text-[#be185d]">
          {siteData.services.title}
        </h2>
        <div 
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 ${
            isInView ? "opacity-100" : "opacity-0"
          } transition-opacity duration-1000`}
        >
          {siteData.services.items.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2 
              }}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-[#be185d]">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#be185d] text-white py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">HairFlix Salon</h3>
            <p className="text-white/80">
              Transforming styles, empowering individuals through expert hair artistry.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-2">
              <div className="flex items-center">
                <MapPin className="mr-2" size={20} />
                {siteData.address}
              </div>
              <div className="flex items-center">
                <Phone className="mr-2" size={20} />
                {siteData.phone}
              </div>
              <div className="flex items-center">
                <Mail className="mr-2" size={20} />
                hello@hairflixsalon.com
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {siteData.navigation.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  className="block text-white/80 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}