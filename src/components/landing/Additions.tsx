"use client";

import { motion } from "framer-motion";
import {
  Droplets,
  PaintBucket,
  Wrench,
  Layers,
  WashingMachine,
  Plus,
  Maximize2,
  Wind,
} from "lucide-react";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";

const additions = [
  { icon: Maximize2, name: "חלונות", description: "ניקוי פנימי וחיצוני, מסגרות, מסילות וזכוכית מרפסת", color: "from-sky-500/10 to-sky-600/5", iconColor: "text-sky-500" },
  { icon: Droplets, name: "ריסוס וחיטוי", description: "חיטוי משטחים, טיפול ריחות, ריסוס מורשה וסניטציה", color: "from-emerald-500/10 to-emerald-600/5", iconColor: "text-emerald-500" },
  { icon: Wrench, name: "תיקוני תקלות", description: "תיקונים קלים, אינסטלציה, חשמל ושירותי הנדימן", color: "from-orange-500/10 to-orange-600/5", iconColor: "text-orange-500" },
  { icon: PaintBucket, name: "צבע", description: "תיקוני קירות, צביעת חדר, דירה ושיקום לאחר תיקון", color: "from-violet-500/10 to-violet-600/5", iconColor: "text-violet-500" },
  { icon: Layers, name: "שיוף רצפה", description: "פוליש, שטיפה מכנית, שעווה, טיפול שיש ועץ", color: "from-amber-500/10 to-amber-600/5", iconColor: "text-amber-600" },
  { icon: WashingMachine, name: "כביסה", description: "כביסה, ייבוש, גיהוץ, קיפול, משלוח וחזרה", color: "from-blue-500/10 to-blue-600/5", iconColor: "text-blue-500" },
  { icon: Wind, name: "משלוח כביסה", description: "איסוף ומשלוח חזרה עם הנחה לבעלי מנוי", color: "from-teal-500/10 to-teal-600/5", iconColor: "text-teal-500" },
  { icon: Plus, name: "ועוד...", description: "ספות, מזרנים, וילונות, מכשירי חשמל ועוד", color: "from-gray-500/10 to-gray-600/5", iconColor: "text-gray-500" },
];

export function Additions() {
  return (
    <section id="additions" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.015] rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-navy/5 rounded-full px-4 py-1.5 mb-4">
            <span className="text-navy/60 text-xs font-semibold">שדרגו את השירות</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy mb-4">
            תוספות
          </h2>
          <p className="text-lg text-navy/50 max-w-xl mx-auto">
            שדרגו כל רמה בתוספות שמתאימות בדיוק לצרכים שלכם
          </p>
        </AnimatedSection>

        <StaggerChildren staggerDelay={0.08} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {additions.map((addition, i) => {
            const Icon = addition.icon;
            return (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`relative rounded-2xl bg-gradient-to-b ${addition.color} border border-gray-100 p-5 text-center h-full cursor-default group`}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.4 }}
                    className="inline-flex p-3 rounded-xl bg-white shadow-sm mb-3 group-hover:shadow-md transition-shadow"
                  >
                    <Icon size={24} className={addition.iconColor} />
                  </motion.div>
                  <h3 className="font-bold text-navy mb-1.5 text-sm sm:text-base">{addition.name}</h3>
                  <p className="text-[11px] sm:text-xs text-navy/45 leading-relaxed">{addition.description}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
