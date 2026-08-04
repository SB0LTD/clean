"use client";

import { motion } from "framer-motion";
import { Building2, Receipt, Users, FileText, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import Link from "next/link";

const features = [
  "חשבונית אוטומטית — ללא עלות נוספת",
  "מספר סניפים ומיקומי שירות",
  "חיוב מרכזי לכל הנכסים",
  "משתמשים מורשים ברמת הארגון",
  "דוחות חודשיים מסכמים",
  "שדות ייחוס ומרכז עלות",
  "ניהול מנויים ורכישות",
  "תמיכה עסקית ייעודית",
];

export function Business() {
  return (
    <section id="business" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-navy/[0.015] rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <AnimatedSection direction="right">
            <div className="inline-flex items-center gap-2 bg-navy/5 border border-navy/10 rounded-full px-4 py-2 mb-6">
              <Building2 size={14} className="text-navy" />
              <span className="text-navy text-xs font-semibold">לעסקים</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-navy mb-4">
              חשבונית בחינם
              <br />
              <span className="text-gradient-gold">לעסקים</span>
            </h2>
            <p className="text-base text-navy/55 mb-8 leading-relaxed">
              משרדים, מרפאות, סטודיואים, נכסי Airbnb ודירות להשכרה —
              קבלו חשבונית מס אוטומטית ללא עלות נוספת עם כל הזמנה.
            </p>

            <ul className="space-y-2.5 mb-8">
              {features.map((feature, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-2.5"
                >
                  <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={11} className="text-gold" />
                  </div>
                  <span className="text-navy/65 text-sm">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <Link href="/book?type=business">
              <Button variant="gold" size="lg">
                הזמנה לעסק
              </Button>
            </Link>
          </AnimatedSection>

          {/* Visual */}
          <AnimatedSection direction="left" delay={0.2}>
            <div className="bg-gradient-navy rounded-3xl p-8 sm:p-10 shadow-2xl border border-gold/5">
              <StaggerChildren staggerDelay={0.1} className="grid grid-cols-2 gap-4">
                {[
                  { icon: Receipt, label: "חשבונית אוטומטית", sub: "ישירות למייל" },
                  { icon: Users, label: "משתמשים מורשים", sub: "שליטה ארגונית" },
                  { icon: FileText, label: "דוחות מסכמים", sub: "חודשי ושנתי" },
                  { icon: Building2, label: "מספר נכסים", sub: "חיוב מרכזי" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <StaggerItem key={i}>
                      <motion.div
                        whileHover={{ scale: 1.05, y: -3 }}
                        className="bg-white/[0.07] backdrop-blur-sm rounded-2xl p-5 text-center border border-white/[0.06] hover:border-gold/20 transition-colors"
                      >
                        <Icon size={28} className="text-gold mx-auto mb-2.5" />
                        <div className="text-white font-bold text-xs sm:text-sm">{item.label}</div>
                        <div className="text-white/40 text-[10px] mt-0.5">{item.sub}</div>
                      </motion.div>
                    </StaggerItem>
                  );
                })}
              </StaggerChildren>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
