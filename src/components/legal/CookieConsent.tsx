"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";
import Link from "next/link";

const CONSENT_KEY = "sb0clean_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      // Show after short delay for better UX
      setTimeout(() => setVisible(true), 2000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: true, date: new Date().toISOString() }));
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: false, date: new Date().toISOString() }));
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md z-[100] bg-white border border-gray-200 rounded-2xl shadow-2xl p-5"
          role="dialog"
          aria-label="הודעת עוגיות"
          aria-describedby="cookie-description"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
              <Cookie size={20} className="text-gold" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-navy text-sm mb-1">שימוש בעוגיות</h3>
              <p id="cookie-description" className="text-navy/60 text-xs leading-relaxed mb-3">
                אנו משתמשים בעוגיות חיוניות לתפקוד האתר, ובעוגיות אנליטיקה לשיפור השירות.
                באפשרותכם לבחור אילו עוגיות לאשר.{" "}
                <Link href="/privacy/" className="text-gold hover:underline">מדיניות פרטיות</Link>
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleAccept}
                  className="px-4 py-1.5 bg-gold text-navy-dark text-xs font-bold rounded-lg hover:bg-gold-light transition-colors"
                >
                  אישור הכל
                </button>
                <button
                  onClick={handleDecline}
                  className="px-4 py-1.5 bg-gray-100 text-navy/60 text-xs font-medium rounded-lg hover:bg-gray-200 transition-colors"
                >
                  חיוניות בלבד
                </button>
              </div>
            </div>
            <button
              onClick={handleDecline}
              className="text-navy/30 hover:text-navy/60 shrink-0"
              aria-label="סגור"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
