"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4">
          <span className="font-bold text-lg">HairFlix Salon</span>
          <div className="hidden md:flex gap-6">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">Home</Link>
            <Link href="/about" className="text-sm text-gray-600 hover:text-gray-900">About</Link>
            <Link href="/services" className="text-sm text-gray-600 hover:text-gray-900">Services</Link>
            <Link href="/contact" className="text-sm text-gray-600 hover:text-gray-900">Contact</Link>
          </div>
        </div>
      </nav>

      <section className="min-h-[85vh] flex items-center px-4 pt-20">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-medium mb-4">Beauty salon</span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">Redefine Your Style, Transform Your Confidence</h1>
            <p className="text-lg text-gray-500 max-w-xl mb-8">HairFlix brings Ahmedabad's most innovative styling experience to life. Discover a personalized transformation that reflects your unique personality and urban sophistication.</p>
            <div className="flex gap-4">
              <Link href="/contact" className="px-6 py-3 bg-rose-600 text-white rounded-lg font-medium hover:bg-rose-700 transition">Book Your Transformation</Link>
              <Link href="/services" className="px-6 py-3 border border-gray-200 rounded-lg font-medium hover:bg-gray-50 transition">View Our Gallery</Link>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-gray-400"><span className="text-yellow-500">★★★★★</span><span>4.5</span><span>(0 reviews)</span></div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Your Style, Our Canvas</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div key={0} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0 }} className="p-6 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition">
              <span className="text-2xl mb-3 block">💇‍♀️</span>
              <h3 className="font-semibold text-lg mb-2">Women's Haircut</h3>
              <p className="text-sm text-gray-500">Precision cutting that frames your face and complements your personal aesthetic</p>
            </motion.div>
            <motion.div key={1} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-6 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition">
              <span className="text-2xl mb-3 block">💇‍♂️</span>
              <h3 className="font-semibold text-lg mb-2">Men's Grooming</h3>
              <p className="text-sm text-gray-500">Contemporary styles that balance professional polish and individual character</p>
            </motion.div>
            <motion.div key={2} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="p-6 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition">
              <span className="text-2xl mb-3 block">🎨</span>
              <h3 className="font-semibold text-lg mb-2">Color Transformation</h3>
              <p className="text-sm text-gray-500">Artful coloring techniques that enhance your natural beauty</p>
            </motion.div>
            <motion.div key={3} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.30000000000000004 }} className="p-6 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition">
              <span className="text-2xl mb-3 block">💆</span>
              <h3 className="font-semibold text-lg mb-2">Hair Treatments</h3>
              <p className="text-sm text-gray-500">Revitalizing treatments that restore shine and health</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Unlock Your Perfect Style</h2>
          <p className="text-gray-500 mb-8">Transform your look, elevate your confidence</p>
          <Link href="/contact" className="px-8 py-4 bg-rose-600 text-white rounded-lg font-medium hover:bg-rose-700 transition">Book Now</Link>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-12 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div><h3 className="font-bold mb-2">HairFlix Salon</h3><p className="text-sm text-gray-500">Unisex salon</p></div>
          <div><h4 className="font-semibold text-sm mb-3">Pages</h4><Link href="/" className="block text-sm text-gray-500 hover:text-gray-900 mb-1">Home</Link><Link href="/about" className="block text-sm text-gray-500 hover:text-gray-900 mb-1">About</Link><Link href="/services" className="block text-sm text-gray-500 hover:text-gray-900 mb-1">Services</Link><Link href="/contact" className="block text-sm text-gray-500 hover:text-gray-900 mb-1">Contact</Link></div>
          <div><h4 className="font-semibold text-sm mb-3">Contact</h4><p className="text-sm text-gray-500 mb-1">Ahmedabad, Gujarat</p><p className="text-sm text-gray-500">079 1234</p></div>
        </div>
      </footer>
    </main>
  );
}
