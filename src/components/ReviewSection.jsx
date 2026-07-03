import React from 'react';
import { Phone, Mail, MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const LOGO_URL = 'https://media.base44.com/images/public/6a327b79904368433b987e8e/baa80d9da_logo_light-01.png';
const BG_IMAGE = 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80';

export default function ReviewSection() {
  const reviewUrl = window.location.origin + '/review';
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=10&data=${encodeURIComponent(reviewUrl)}`;

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-jungle">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={BG_IMAGE}
          alt="African elephants on the savanna at sunrise"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <img
            src={LOGO_URL}
            alt="Pride of Africa Adventures & Safaris logo"
            className="h-20 md:h-24 w-auto"
          />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-3xl md:text-5xl font-bold text-white text-center mb-6"
        >
          ⭐ We'd Love Your Feedback!
        </motion.h2>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-[700px] mx-auto text-center text-white/90 mb-12 leading-relaxed"
        >
          <p className="font-semibold text-lg mb-3">Thank you for choosing Pride of Africa Adventures & Safaris.</p>
          <p>
            We hope your African adventure was everything you dreamed of. Your feedback helps future travelers
            discover unforgettable safari experiences while supporting our dedicated local guides and
            conservation-focused tourism.
          </p>
        </motion.div>

        {/* QR Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-14"
        >
          <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-6">
            📱 Scan the QR Code
          </h3>
          <motion.div
            whileHover={{ scale: 1.03, y: -4 }}
            transition={{ duration: 0.3 }}
            className="inline-block bg-white rounded-2xl shadow-2xl p-6 md:p-8"
          >
            <img
              src={qrSrc}
              alt="QR code linking to the review page for Pride of Africa Adventures & Safaris"
              className="w-56 h-56 md:w-64 md:h-64"
            />
          </motion.div>
          <p className="mt-6 text-gold font-medium text-base md:text-lg">
            Leave a quick review in just 60 seconds.
          </p>
        </motion.div>

        {/* Appreciation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className="w-6 h-6 fill-gold text-gold" />
            ))}
          </div>
          <p className="font-display text-xl font-semibold text-white mb-2">Every review makes a difference.</p>
          <p className="text-white/80">
            Thank you for traveling with us—we look forward to welcoming you back to Africa!
          </p>
        </motion.div>

        {/* Divider */}
        <div className="w-16 h-px bg-gold/50 mx-auto mb-8" />

        {/* Footer / Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-white/80 space-y-4"
        >
          <div>
            <p className="font-display text-lg font-semibold text-white">Pride of Africa Adventures & Safaris</p>
            <p className="text-sm italic">Creating unforgettable journeys across East Africa.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-8 text-sm">
            <a href="tel:+254704559568" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone className="w-4 h-4 text-gold" />
              <span>+254 704 559 568</span>
            </a>
            <a href="tel:+254705756681" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone className="w-4 h-4 text-gold" />
              <span>+254 705 756 681</span>
            </a>
          </div>
          <a
            href="mailto:info@prideofafricaadventures.com"
            className="flex items-center justify-center gap-2 text-sm hover:text-gold transition-colors"
          >
            <Mail className="w-4 h-4 text-gold" />
            <span>info@prideofafricaadventures.com</span>
          </a>
          <div className="flex items-center justify-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-gold" />
            <span>Josem Trust House, 3rd Floor, Masaba Road</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}