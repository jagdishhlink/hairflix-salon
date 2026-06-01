"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Star, CheckCircle, Award, Clock } from "lucide-react";

const siteData = {
  name: "HairFlix Salon",
  contact: {
    phone: "079 1234",
    address: "Ahmedabad, Gujarat"
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" }
  ],
  hero: {
    headline: "Redefine Your Style, Transform Your Confidence",
    subheadline: "HairFlix brings Ahmedabad's most innovative styling experience to life. Discover a personalized transformation that reflects your unique personality and urban sophistication.",
    cta: "Book Your Transformation",
    ctaSecondary: "View Our Gallery"
  },
  about: {
    title: "Where Artistry Meets Personal Expression",
    story: "Founded in the heart of Ahmedabad, HairFlix Salon emerged from a passion to revolutionize personal styling. Our team combines technical precision with creative vision, understanding that every haircut tells a story unique to the individual.",
    highlights: [
      {
        icon: "✂️",
        title: "Unisex Expertise",
        description: "Tailored styles for every gender and hair type"
      },
      {
        icon: "🌟",
        title: "Precision Techniques", 
        description: "Advanced cutting and styling methodologies"
      },
      {
        icon: "🌿",
        title: "Sustainable Products",
        description: "Eco-friendly, professional-grade hair care"
      },
      {
        icon: "🎨", 
        title: "Personalized Consultation",
        description: "Individual styling strategy for each client"
      }
    ]
  }
};

export default function Page() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="bg-[#fefcfa] min-h-screen font-jost text-gray-800">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-playfair font-bold text-[#be185d]">
            HairFlix
          </Link>
          <div className="flex space-x-6">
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
      <header className="pt-24 pb-16 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#be185d] mb-6">
            {siteData.hero.headline}
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            {siteData.hero.subheadline}
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              href="/book"
              className="bg-[#be185d] text-white px-6 py-3 rounded-full hover:bg-[#9d1253] transition-colors"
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
      </header>

      {/* About Narrative Section */}
      <section ref={ref} className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl font-playfair font-bold text-[#be185d] mb-6">
            {siteData.about.title}
          </h2>
          <p className="text-xl text-gray-600">
            {siteData.about.story}
          </p>
        </motion.div>
      </section>

      {/* Highlights Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteData.about.highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2 
              }}
              className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-all"
            >
              <div className="text-4xl mb-4">{highlight.icon}</div>
              <h3 className="text-xl font-semibold text-[#be185d] mb-2">
                {highlight.title}
              </h3>
              <p className="text-gray-600">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#be185d] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-playfair mb-4">HairFlix Salon</h2>
          <div className="space-y-2">
            <p>{siteData.contact.address}</p>
            <p>Contact: {siteData.contact.phone}</p>
            <div className="flex justify-center space-x-4 pt-4">
              {siteData.navigation.map((item) => (
                <Link 
                  key={item.href}
                  href={item.href}
                  className="hover:text-white/80 transition-colors"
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