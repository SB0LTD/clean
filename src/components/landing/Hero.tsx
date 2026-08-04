"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import Link from "next/link";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* Deep layered gradient background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 bg-gradient-hero"
      />

      {/* Radial depth layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(200,165,77,0.06)_0%,transparent_50%)]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(42,53,88,0.8)_0%,transparent_60%)]" />
      </div>

      {/* Noise texture overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.03] pointer-events-none" />

      {/* Floating particles */}
      <FloatingParticles count={40} color="rgba(200, 165, 77, 0.25)" />

      {/* Decorative rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] border border-gold/[0.04] rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] sm:w-[900px] sm:h-[900px] border border-gold/[0.03] rounded-full"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 240, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] sm:w-[1100px] sm:h-[1100px] border border-gold/[0.02] rounded-full"
        />
      </div>

      {/* Main content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32"
      >
        <div className="text-center">
          {/* Logo mark */}
          <AnimatedSection delay={0.1}>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mb-8"
            >
              <img
                src="/logo.png"
                alt="SB0"
                className="h-16 w-16 sm:h-20 sm:w-20 mx-auto rounded-2xl shadow-2xl shadow-black/40 ring-1 ring-gold/20"
              />
            </motion.div>
          </AnimatedSection>

          {/* Premium badge */}
          <AnimatedSection delay={0.2}>
            <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2.5 mb-8">
              <Sparkles size={14} className="text-gold" />
              <span className="text-gold text-xs font-bold tracking-widest uppercase">Premium Service</span>
              <Sparkles size={14} className="text-gold" />
            </div>
          </AnimatedSection>

          {/* Main headline */}
          <AnimatedSection delay={0.3}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6">
              שירותי ניקיון פרימיום
              <br />
              <span className="text-gradient-gold">לבית ולעסק</span>
            </h1>
          </AnimatedSection>

          {/* Subheading */}
          <AnimatedSection delay={0.4}>
            <p className="text-lg sm:text-xl text-white/50 mb-4 font-light max-w-lg mx-auto">
              הזמנה מהירה בקליק. תמחור שקוף. צוות מקצועי ואמין.
            </p>
          </AnimatedSection>

          {/* Timer badge */}
          <AnimatedSection delay={0.5}>
            <motion.div
              animate={{ boxShadow: ["0 0 0 0 rgba(200,165,77,0)", "0 0 20px 4px rgba(200,165,77,0.15)", "0 0 0 0 rgba(200,165,77,0)"] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 mb-10"
            >
              <Clock size={18} className="text-gold" />
              <span className="text-white font-semibold">הזמנה תוך 60 שניות</span>
            </motion.div>
          </AnimatedSection>

          {/* CTA Buttons */}
          <AnimatedSection delay={0.6}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <Link href="/book">
                <Button variant="gold" size="xl" pulse icon={<MapPin size={22} />}>
                  הזמן עכשיו
                </Button>
              </Link>
              <Link href="/leonardo">
                <Button variant="outline" size="lg">
                  דיירי מגדל לאונרדו
                </Button>
              </Link>
            </div>
          </AnimatedSection>

          {/* Trust indicators */}
          <AnimatedSection delay={0.7}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
              {[
                { icon: "💳", label: "תשלום מיידי", sublabel: "דרך SB0Pay" },
                { icon: "🧾", label: "חשבונית אוטומטית", sublabel: "גם לעסקים בחינם" },
                { icon: "👥", label: "עובדים קבועים", sublabel: "אמינים ומפוקחים" },
                { icon: "📍", label: "הזמנה לפי מפה", sublabel: "כתובת או לוויין" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="glass rounded-xl p-3 sm:p-4"
                >
                  <div className="text-2xl mb-1.5">{item.icon}</div>
                  <div className="text-white text-xs sm:text-sm font-semibold">{item.label}</div>
                  <div className="text-white/30 text-[10px] sm:text-xs mt-0.5">{item.sublabel}</div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent pointer-events-none" />
    </section>
  );
}
