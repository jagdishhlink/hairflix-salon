"use client"

import { motion, useInView } from "framer-motion"
import { Mail, MapPin, Phone, Star } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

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
  contact: {
    headline: "Connect With Your Style Transformation",
    subheadline: "Ready to redefine your look? Reach out and let our experts craft your perfect style journey."
  }
}

export default function Page() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div className="bg-[#fefcfa] min-h-screen font-jost text-gray-800">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
        <div className="container mx-auto flex justify-between items-center py-4 px-4">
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

      {/* Contact Hero */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 pt-24 pb-12 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#be185d] mb-4">
          {siteData.contact.headline}
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
          {siteData.contact.subheadline}
        </p>
      </motion.div>

      {/* Contact Form & Info */}
      <div ref={ref} className="container mx-auto px-4 grid md:grid-cols-2 gap-12 pb-16">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white shadow-lg rounded-xl p-8"
        >
          <h2 className="text-3xl font-playfair text-[#be185d] mb-6">
            Book Your Consultation
          </h2>
          <form className="space-y-4">
            <input 
              type="text" 
              placeholder="Full Name" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#be185d]/30"
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#be185d]/30"
            />
            <textarea 
              placeholder="Your Message" 
              rows={4} 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#be185d]/30"
            ></textarea>
            <button 
              className="w-full bg-[#be185d] text-white py-3 rounded-lg hover:bg-[#be185d]/90 transition-colors"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="bg-white shadow-lg rounded-xl p-6 flex items-center space-x-4">
            <Phone className="text-[#be185d] w-12 h-12" />
            <div>
              <h3 className="font-bold text-xl">Call Us</h3>
              <p className="text-gray-600">{siteData.phone}</p>
            </div>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 flex items-center space-x-4">
            <MapPin className="text-[#be185d] w-12 h-12" />
            <div>
              <h3 className="font-bold text-xl">Our Location</h3>
              <p className="text-gray-600">{siteData.address}</p>
            </div>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 flex items-center space-x-4">
            <Mail className="text-[#be185d] w-12 h-12" />
            <div>
              <h3 className="font-bold text-xl">Email Us</h3>
              <p className="text-gray-600">hello@hairflixsalon.com</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-[#be185d] text-white py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-playfair mb-4">HairFlix Salon</h3>
            <p className="text-white/80">Transforming styles, elevating confidence in the heart of Ahmedabad.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            {siteData.navigation.map((item) => (
              <Link 
                key={item.href} 
                href={item.href} 
                className="block text-white/80 hover:text-white mb-2"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <p>{siteData.phone}</p>
            <p>{siteData.address}</p>
          </div>
        </div>
        <div className="text-center mt-8 border-t border-white/20 pt-4">
          © {new Date().getFullYear()} HairFlix Salon. All Rights Reserved.
        </div>
      </footer>
    </div>
  )
}