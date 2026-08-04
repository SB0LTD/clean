"use client";

import { Phone, Mail, Shield, CreditCard } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-navy text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <img src="/logo.png" alt="SB0" className="h-9 w-9 rounded" />
              <div className="text-2xl font-black text-white tracking-tight">
                SB0 <span className="text-gradient-gold">CLEAN</span>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              שירותי ניקיון ותחזוקת בית פרימיום.
              <br />
              טכנולוגיה. שירות. בית נקי יותר.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">שירותים</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#packages" className="hover:text-gold transition-colors">חבילות ניקיון</Link></li>
              <li><Link href="#additions" className="hover:text-gold transition-colors">תוספות</Link></li>
              <li><Link href="#plans" className="hover:text-gold transition-colors">מנויים ותכניות</Link></li>
              <li><Link href="/leonardo" className="hover:text-gold transition-colors">מגדל לאונרדו</Link></li>
            </ul>
          </div>

          {/* Business */}
          <div>
            <h4 className="text-white font-semibold mb-4">לעסקים</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#business" className="hover:text-gold transition-colors">ניקיון משרדים</Link></li>
              <li><Link href="#business" className="hover:text-gold transition-colors">חשבונית בחינם</Link></li>
              <li><Link href="#business" className="hover:text-gold transition-colors">חיוב מרכזי</Link></li>
              <li><Link href="#business" className="hover:text-gold transition-colors">נכסי Airbnb</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">יצירת קשר</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-gold" />
                <span>שירות לקוחות אנושי</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-gold" />
                <span>support@clean.sb0.tech</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield size={14} className="text-gold" />
                <span>עובדים מפוקחים ואמינים</span>
              </li>
              <li className="flex items-center gap-2">
                <CreditCard size={14} className="text-gold" />
                <span>תשלום מאובטח דרך SB0Pay</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} SB0 Clean. כל הזכויות שמורות.</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-gold transition-colors">תנאי שימוש</Link>
            <Link href="/privacy" className="hover:text-gold transition-colors">מדיניות פרטיות</Link>
            <span className="text-gold font-medium">clean.sb0.tech</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
