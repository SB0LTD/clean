"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Accessibility, X } from "lucide-react";

export function AccessibilityWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating accessibility button — required by IS 5568 */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-[90] w-12 h-12 bg-navy rounded-full flex items-center justify-center shadow-lg hover:bg-navy-light transition-colors border border-gold/20"
        aria-label="הצהרת נגישות"
        title="נגישות"
      >
        <Accessibility size={20} className="text-gold" />
      </button>

      {/* Accessibility panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="fixed bottom-20 left-4 z-[95] w-80 bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden"
            role="dialog"
            aria-label="הצהרת נגישות"
          >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-navy text-sm flex items-center gap-2">
                <Accessibility size={16} className="text-gold" />
                נגישות
              </h3>
              <button onClick={() => setOpen(false)} className="text-navy/30 hover:text-navy/60" aria-label="סגור">
                <X size={16} />
              </button>
            </div>
            <div className="p-4 text-xs text-navy/70 leading-relaxed space-y-3 max-h-64 overflow-y-auto">
              <p>
                <strong>אס. בי. זירו בע&quot;מ</strong> (ח.פ. 516360534) מחויבת להנגשת אתר זה לכלל הציבור,
                בהתאם לתקן הישראלי IS 5568 ולתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), תשע&quot;ג-2013.
              </p>
              <p>
                האתר נבנה בהתאם להנחיות WCAG 2.1 ברמת AA, ותומך בקוראי מסך, ניווט מקלדת,
                התאמת גופנים וניגודיות, וטכנולוגיות מסייעות נוספות.
              </p>
              <p>
                <strong>רכז נגישות:</strong>
                <br />
                דוא&quot;ל: accessibility@sb0.tech
                <br />
                טלפון: יצירת קשר דרך האתר
              </p>
              <p>
                <strong>תאריך עדכון:</strong> אוגוסט 2026
              </p>
              <p>
                אם נתקלתם בבעיית נגישות באתר, אנא פנו אלינו ונפעל לתקנה בהקדם.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
