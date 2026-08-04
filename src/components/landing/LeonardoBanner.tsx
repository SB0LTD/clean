"use client";

import { motion } from "framer-motion";
import { Building, Percent, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import Link from "next/link";

export function LeonardoBanner() {
  return (
    <section className="py-20 bg-gradient-navy relative overflow-hidden">
      {/* Particles */}
      <FloatingParticles count={20} color="rgba(200, 165, 77, 0.15)" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/[0.04] rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          {/* Exclusive badge */}
          <motion.div
            animate={{ boxShadow: ["0 0 0 0 rgba(200,165,77,0)", "0 0 30px 8px rgba(200,165,77,0.1)", "0 0 0 0 rgba(200,165,77,0)"] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2.5 mb-8"
          >
            <Building size={14} className="text-gold" />
            <span className="text-gold text-xs font-bold tracking-wide">בלעדי לדיירי מגדל לאונרדו</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-3">
            שירותי ניקיון פרימיום
            <br />
            <span className="text-gradient-gold">למגדל לאונרדו</span>
          </h2>

          <p className="text-white/50 text-lg mb-8">
            אמין. מדויק. נוח.
          </p>

          {/* Discount */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-4 glass rounded-2xl px-8 py-5 mb-10 border border-gold/20"
          >
            <Percent size={24} className="text-gold" />
            <div className="text-right">
              <div className="text-4xl font-black text-gold">10%</div>
              <div className="text-white/60 text-sm">הנחה בביקור הראשון</div>
            </div>
          </motion.div>

          <div className="flex justify-center">
            <Link href="/leonardo">
              <Button variant="gold" size="lg" icon={<ArrowLeft size={18} />}>
                להזמנה בלעדית לדיירי לאונרדו
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
