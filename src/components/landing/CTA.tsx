"use client";

import { motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import Link from "next/link";

export function CTA() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/[0.03] rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 mb-6">
            <Sparkles size={18} className="text-gold" />
            <span className="text-gold font-bold text-sm">הזמנה ב-60 שניות</span>
            <Sparkles size={18} className="text-gold" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-navy mb-6">
            סרקו להזמנה מיידית
          </h2>

          <motion.p
            className="text-xl sm:text-2xl font-bold text-navy/80 mb-2"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            clean.sb0.tech
          </motion.p>

          <p className="text-navy/35 mb-10 text-sm">
            טכנולוגיה. שירות. בית נקי יותר.
          </p>

          <Link href="/book">
            <Button variant="gold" size="xl" pulse icon={<MapPin size={22} />}>
              הזמן עכשיו בקליק
            </Button>
          </Link>

          <div className="mt-8 flex items-center justify-center gap-2 text-navy/30 text-xs">
            <MapPin size={12} />
            <span>אפשרות הזמנה חכמה במפה / לוויין / תלת מימד</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
