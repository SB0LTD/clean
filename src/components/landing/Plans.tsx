"use client";

import { motion } from "framer-motion";
import { Calendar, CalendarDays, Repeat, Zap, Gift } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { TiltCard } from "@/components/motion/TiltCard";
import Link from "next/link";

const plans = [
  { icon: Calendar, name: "Weekly", nameHe: "אחת לשבוע", description: "ניקיון קבוע ושקט נפשי", benefit: "הכי משתלם לתחזוקה שוטפת", emoji: "🗓️" },
  { icon: CalendarDays, name: "Bi-Weekly", nameHe: "אחת לשבועיים", description: "איזון מושלם", benefit: "שמרו על הבית ללא התחייבות שבועית", emoji: "📅" },
  { icon: Repeat, name: "Flex 4", nameHe: "4 ביקורים", description: "גמישות מלאה", benefit: "קבעו ביקור מתי שנוח לכם", emoji: "🔄" },
  { icon: Zap, name: "Flex 8", nameHe: "8 ביקורים", description: "לשקט אמיתי", benefit: "מקסימום גמישות וניקיון", emoji: "⚡" },
];

export function Plans() {
  return (
    <section id="plans" className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,rgba(200,165,77,0.03)_0%,transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-navy/5 rounded-full px-4 py-1.5 mb-4">
            <span className="text-navy/60 text-xs font-semibold">חסכו עם מנוי</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy mb-4">
            מנויים ותכניות
          </h2>
          <p className="text-lg text-navy/50 max-w-2xl mx-auto">
            צוות קבוע, מחירים מוזלים, עדיפות בזימון ושקט נפשי
          </p>
        </AnimatedSection>

        <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <StaggerItem key={plan.name}>
                <TiltCard intensity={5} className="h-full">
                  <div className="h-full rounded-2xl bg-white border border-gray-100 shadow-lg shadow-black/[0.03] p-6 text-center flex flex-col">
                    <div className="text-3xl mb-3">{plan.emoji}</div>
                    <h3 className="text-lg font-bold text-navy">{plan.name}</h3>
                    <p className="text-sm text-navy/50 mt-0.5 mb-3">{plan.nameHe}</p>
                    <p className="text-xs text-navy/40 mb-5 flex-1">{plan.benefit}</p>
                    <Link href={`/book?plan=${plan.name.toLowerCase()}`}>
                      <Button variant="navy" size="sm" className="w-full">
                        בחר תכנית
                      </Button>
                    </Link>
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerChildren>

        {/* Laundry discount banner */}
        <AnimatedSection delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-gradient-navy rounded-2xl p-6 sm:p-8 text-center border border-gold/10 shadow-xl"
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <Gift size={20} className="text-gold" />
              <span className="text-gold font-bold text-sm">הטבה למנויים</span>
            </div>
            <p className="text-white text-base sm:text-lg font-semibold mb-2">
              הנחה על משלוח כביסה חזרה ברכישת תכנית משתלמת
            </p>
            <p className="text-white/40 text-sm">
              כל תכנית כוללת הנחות על שירותים נוספים, עדיפות בזימון וצוות קבוע
            </p>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
