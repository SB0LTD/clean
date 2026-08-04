"use client";

import { motion } from "framer-motion";
import { Building, Percent, MapPin, Clock, Shield, CreditCard, Users, Phone, Check, Sparkles } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

const leonardoPackages = [
  {
    id: "classic",
    name: "Classic",
    nameHe: "ניקיון שוטף",
    originalPrice: 219,
    price: 197,
    features: ["ניקוי כללי", "אבק ושאיבה", "שטיפת רצפות", "חדר רחצה ומטבח"],
  },
  {
    id: "premium",
    name: "Premium",
    nameHe: "ניקיון יסודי",
    originalPrice: 329,
    price: 296,
    features: ["ניקוי יסודי בכל החדרים", "מטבח וחדר רחצה מעמיקים", "חלונות פנימיים", "פרטים קטנים"],
  },
  {
    id: "deluxe",
    name: "Deluxe",
    nameHe: "ניקיון עמוק",
    originalPrice: 499,
    price: 449,
    popular: true,
    features: ["ניקוי עמוק ומקיף", "חיטוי והברקה", "מרפסת", "טיפול מיוחד בפרטים"],
  },
];

export default function LeonardoPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[80vh] flex items-center bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 right-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-80 h-80 bg-gold/3 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
            <div className="text-center">
              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-6"
              >
                <img src="/logo.png" alt="SB0" className="h-14 w-14 mx-auto rounded-xl shadow-lg shadow-black/30" />
              </motion.div>

              {/* Exclusive badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-5 py-2.5 mb-8"
              >
                <Building size={16} className="text-gold" />
                <span className="text-gold font-bold text-sm">בלעדי לדיירי מגדל לאונרדו</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4"
              >
                שירותי ניקיון פרימיום
                <br />
                <span className="text-gradient-gold">למגדל לאונרדו</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-white/60 mb-6"
              >
                אמין. מדויק. נוח.
              </motion.p>

              {/* 10% Discount */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-3 bg-navy-light border-2 border-gold/40 rounded-2xl px-8 py-5 mb-10"
              >
                <div className="text-5xl font-black text-gold">10%</div>
                <div className="text-right">
                  <div className="text-white font-bold text-lg">הנחה</div>
                  <div className="text-white/60 text-sm">בביקור הראשון</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Link href="/book?building=leonardo&discount=10">
                  <Button variant="gold" size="xl" pulse icon={<MapPin size={22} />}>
                    הזמן עכשיו — מגדל לאונרדו
                  </Button>
                </Link>
              </motion.div>

              {/* Trust row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12"
              >
                {[
                  { icon: <Phone size={20} />, label: "שירות לקוחות אנושי" },
                  { icon: <Users size={20} />, label: "עובדים קבועים ומפוקחים" },
                  { icon: <CreditCard size={20} />, label: "הזמנה ותשלום מיידי SB0Pay" },
                  { icon: <Shield size={20} />, label: "חשבונית אוטומטית — גם לעסקים" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 p-3">
                    <div className="text-gold">{item.icon}</div>
                    <div className="text-white/70 text-xs text-center font-medium">{item.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Packages for Leonardo */}
        <section className="py-16 bg-cream">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-black text-navy mb-3">
                חבילות ניקיון — מחירי לאונרדו
              </h2>
              <p className="text-navy/60">
                תמחור חכם לפי גודל הבית, רמת הניקיון והתוספות
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {leonardoPackages.map((pkg) => (
                <Card key={pkg.id} highlight={pkg.popular} className="text-center flex flex-col">
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="popular">מומלץ</Badge>
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-navy">{pkg.name}</h3>
                  <p className="text-sm text-navy/50 mt-1 mb-4">{pkg.nameHe}</p>

                  <ul className="space-y-2 text-right mb-6 flex-1">
                    {pkg.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-navy/70">
                        <Check size={14} className="text-gold shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-gray-100 pt-4">
                    <div className="text-xs text-navy/40 line-through">₪{pkg.originalPrice}</div>
                    <div className="text-3xl font-black text-navy">₪{pkg.price}</div>
                    <div className="text-xs text-gold font-semibold mb-4">כולל 10% הנחת לאונרדו</div>
                    <Link href={`/book?building=leonardo&package=${pkg.id}&discount=10`}>
                      <Button variant={pkg.popular ? "gold" : "navy"} size="md" className="w-full">
                        הזמן עכשיו
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additions strip */}
        <section className="py-12 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold text-navy mb-6">תוספות</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["חלונות", "כביסה", "ריסוס", "תיקונים קלים", "צבע", "שיוף רצפה"].map((item) => (
                <span
                  key={item}
                  className="bg-navy text-white px-5 py-2 rounded-full text-sm font-medium"
                >
                  • {item}
                </span>
              ))}
            </div>
            <p className="text-navy/50 text-sm mt-4">
              תמחור חכם לפי גודל הבית, רמת הניקיון והתוספות.
            </p>
          </div>
        </section>

        {/* Membership */}
        <section className="py-12 bg-cream">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Card highlight className="py-8">
              <Sparkles size={24} className="text-gold mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-navy mb-2">Membership</h3>
              <p className="text-navy/60 mb-4">מנוי חודשי משתלם — צוות קבוע, עדיפות בזימון ומחירים מוזלים</p>
              <Link href="/book?building=leonardo&plan=membership">
                <Button variant="gold" size="lg">
                  הצטרפו למנויי לאונרדו
                </Button>
              </Link>
            </Card>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 bg-gradient-navy text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-black text-white mb-4">
              סרקו להזמנה מהירה
            </h2>
            <p className="text-2xl font-bold text-gold mb-2">clean.sb0.tech</p>
            <div className="inline-flex items-center gap-2 bg-navy-light border border-gold/20 rounded-full px-5 py-2 mt-4 mb-6">
              <Clock size={16} className="text-gold" />
              <span className="text-white font-medium">הזמנה ב-60 שניות</span>
            </div>
            <p className="text-white/40 text-sm">
              <MapPin size={12} className="inline ml-1" />
              אפשרות הזמנה חכמה במפה / לוויין
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
