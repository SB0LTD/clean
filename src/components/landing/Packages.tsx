"use client";

import { motion } from "framer-motion";
import { Check, Star, Crown, Gem, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { TiltCard } from "@/components/motion/TiltCard";
import { CountUp } from "@/components/motion/CountUp";
import Link from "next/link";

const packages = [
  {
    id: "classic",
    name: "Classic",
    nameHe: "ניקיון שוטף",
    price: 219,
    icon: Home,
    highlight: false,
    popular: false,
    color: "from-slate-500/10 to-slate-600/5",
    iconBg: "bg-slate-100 text-slate-600",
    features: [
      "ניקוי כללי של הבית",
      "אבק, שאיבה וניגוב",
      "שטיפת רצפות",
      "ניקוי חדר רחצה",
      "ניקוי מטבח חיצוני",
      "ריקון פחים",
      "סידור וקרצוף קל",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    nameHe: "ניקיון יסודי",
    price: 329,
    icon: Star,
    highlight: false,
    popular: false,
    color: "from-blue-500/10 to-blue-600/5",
    iconBg: "bg-blue-50 text-blue-600",
    features: [
      "ניקוי יסודי בכל החדרים",
      "חדרי רחצה ומטבח מעמיקים",
      "פירוק אבק ונתמים",
      "ניקוי חלונות פנימיים",
      "טיפול בפרטים הקטנים",
      "סידור מורחב",
      "טיפול משטחים ספציפי",
    ],
  },
  {
    id: "deluxe",
    name: "Deluxe",
    nameHe: "ניקיון עמוק ומקיף",
    price: 499,
    icon: Crown,
    highlight: true,
    popular: true,
    color: "from-gold/10 to-gold/5",
    iconBg: "bg-gold/10 text-gold",
    features: [
      "ניקוי עמוק ומקיף",
      "חיטוי והברקה",
      "טיפול בפרטים הקטנים",
      "ניקוי מאחורי ריהוט",
      "טיפול משטחים מיוחד",
      "מרפסת",
      "זמן וטיפול מורחב",
    ],
  },
  {
    id: "master",
    name: "Master",
    nameHe: "רמת שירות גבוהה במיוחד",
    price: 799,
    icon: Gem,
    highlight: false,
    popular: false,
    color: "from-purple-500/10 to-purple-600/5",
    iconBg: "bg-purple-50 text-purple-600",
    features: [
      "שירות מקיף ומפורט",
      "צוות מורחב ומנוסה",
      "פיקוח ובקרה מלאים",
      "תוכנית ניקיון מותאמת",
      "תיאום שירותי בית",
      "תמיכה ייעודית",
      "סקירת נכס תקופתית",
    ],
  },
];

export function Packages() {
  return (
    <section id="packages" className="py-24 bg-cream relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/[0.02] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy/[0.02] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-navy/5 rounded-full px-4 py-1.5 mb-4">
            <span className="text-navy/60 text-xs font-semibold">בחרו את הרמה שלכם</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy mb-4">
            חבילות ניקיון
          </h2>
          <p className="text-lg text-navy/50 max-w-2xl mx-auto">
            תמחור חכם לפי גודל הבית, רמת הניקיון והתוספות.
            <br className="hidden sm:block" />
            מחיר סופי לפני תשלום — ללא הפתעות.
          </p>
        </AnimatedSection>

        {/* Packages grid */}
        <StaggerChildren staggerDelay={0.12} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <StaggerItem key={pkg.id}>
                <TiltCard intensity={6} className="h-full">
                  <div
                    className={`
                      relative h-full rounded-2xl bg-white p-6 flex flex-col
                      border ${pkg.highlight ? "border-gold/40 shadow-xl shadow-gold/10" : "border-gray-100 shadow-lg shadow-black/[0.03]"}
                      bg-gradient-to-b ${pkg.color}
                    `}
                  >
                    {/* Popular badge */}
                    {pkg.popular && (
                      <motion.div
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
                        className="absolute -top-3 left-1/2 -translate-x-1/2 z-10"
                      >
                        <Badge variant="popular">הכי פופולרי</Badge>
                      </motion.div>
                    )}

                    {/* Top highlight line */}
                    {pkg.highlight && (
                      <div className="absolute top-0 left-4 right-4 h-[2px] bg-gradient-gold rounded-full" />
                    )}

                    {/* Icon + Name */}
                    <div className="text-center mb-5">
                      <motion.div
                        whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                        className={`inline-flex p-3.5 rounded-xl mb-3 ${pkg.iconBg}`}
                      >
                        <Icon size={26} />
                      </motion.div>
                      <h3 className="text-xl font-bold text-navy">{pkg.name}</h3>
                      <p className="text-sm text-navy/50 mt-0.5">{pkg.nameHe}</p>
                    </div>

                    {/* Features */}
                    <ul className="space-y-2 mb-6 flex-1">
                      {pkg.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-navy/65">
                          <Check size={14} className="text-gold shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Price + CTA */}
                    <div className="text-center mt-auto pt-5 border-t border-gray-100/80">
                      <div className="text-[11px] text-navy/35 mb-0.5 uppercase tracking-wider font-medium">החל מ-</div>
                      <div className="text-3xl font-black text-navy mb-4">
                        <CountUp target={pkg.price} prefix="₪" />
                      </div>
                      <Link href={`/book?package=${pkg.id}`}>
                        <Button
                          variant={pkg.highlight ? "gold" : "navy"}
                          size="md"
                          className="w-full"
                        >
                          הזמן עכשיו
                        </Button>
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
