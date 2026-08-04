"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="SB0" className="h-8 w-8 rounded" />
            <div className="text-2xl font-black text-white tracking-tight">
              SB0 <span className="text-gradient-gold">CLEAN</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#packages" className="text-white/80 hover:text-gold transition-colors text-sm font-medium">
              חבילות
            </Link>
            <Link href="#additions" className="text-white/80 hover:text-gold transition-colors text-sm font-medium">
              תוספות
            </Link>
            <Link href="#plans" className="text-white/80 hover:text-gold transition-colors text-sm font-medium">
              מנויים
            </Link>
            <Link href="#business" className="text-white/80 hover:text-gold transition-colors text-sm font-medium">
              לעסקים
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link href="/account/" className="hidden sm:flex items-center gap-1 text-white/70 hover:text-gold transition-colors">
              <User size={18} />
            </Link>
            <Link href="/book/">
              <Button variant="gold" size="sm">
                <MapPin size={16} />
                הזמן עכשיו
              </Button>
            </Link>
            
            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-white/80 hover:text-gold"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy border-t border-gold/10"
          >
            <nav className="px-4 py-4 flex flex-col gap-3">
              <Link href="#packages" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-gold py-2 font-medium">
                חבילות
              </Link>
              <Link href="#additions" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-gold py-2 font-medium">
                תוספות
              </Link>
              <Link href="#plans" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-gold py-2 font-medium">
                מנויים
              </Link>
              <Link href="#business" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-gold py-2 font-medium">
                לעסקים
              </Link>
              <Link href="/account" onClick={() => setMobileMenuOpen(false)} className="text-white/80 hover:text-gold py-2 font-medium">
                החשבון שלי
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
