import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-obsidian text-white text-xs h-10 hidden md:flex items-center px-4">
      <div className="max-w-[1400px] mx-auto w-full flex items-center justify-between">
        {/* Left: Contact Info */}
        <div className="flex items-center gap-3">
          <a href="tel:+254704559568" className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Phone className="w-3.5 h-3.5" />
            <span>+254 704 559 568</span>
          </a>
          <span className="text-white/20">|</span>
          <a href="tel:+254705756681" className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Phone className="w-3.5 h-3.5" />
            <span>+254 705 756 681</span>
          </a>
          <span className="text-white/20 hidden xl:inline">|</span>
          <a href="mailto:info@prideofafricaadventures.com" className="hidden xl:flex items-center gap-1.5 hover:text-gold transition-colors">
            <Mail className="w-3.5 h-3.5" />
            <span>info@prideofafricaadventures.com</span>
          </a>
        </div>

        {/* Right: Action Buttons + Social Icons */}
        <div className="flex items-center gap-2">
          {/* WhatsApp Button */}
          <a href="https://wa.me/254704559568" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#009900] hover:bg-[#009900]/90 text-white px-2.5 py-1 rounded transition-colors">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          {/* Call Now Button */}
          <a href="tel:+254704559568"
            className="flex items-center gap-1.5 border border-white/30 hover:border-gold hover:text-gold text-white px-2.5 py-1 rounded transition-colors">
            <Phone className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </a>

          <span className="text-white/20 mx-1">|</span>

          {/* Social Icons — 25% larger: w-5 h-5 */}
          <a href="https://www.facebook.com/prideofafricaadventuressafaris/" target="_blank" rel="noopener noreferrer"
            aria-label="Facebook" className="hover:opacity-80 transition-opacity">
            <svg className="w-5 h-5 text-[#1877F2] hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="https://www.instagram.com/prideofafricaadventuressafaris/" target="_blank" rel="noopener noreferrer"
            aria-label="Instagram" className="hover:opacity-80 transition-opacity">
            <svg className="w-5 h-5 text-[#E4405F] hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a href="https://www.youtube.com/@prideofafricasafaris" target="_blank" rel="noopener noreferrer"
            aria-label="YouTube" className="hover:opacity-80 transition-opacity">
            <svg className="w-5 h-5 text-[#FF0000] hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
          {/* TikTok */}
          <a href="https://www.tiktok.com/@prideofafricasafa" target="_blank" rel="noopener noreferrer"
            aria-label="TikTok" className="hover:opacity-80 transition-opacity">
            <svg className="w-5 h-5 text-white hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.94a8.16 8.16 0 0 0 4.78 1.52V7.01a4.85 4.85 0 0 1-1.01-.32z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}