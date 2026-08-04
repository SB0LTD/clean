"use client";

import { motion } from "framer-motion";
import { Check, Home, Star, Crown, Gem, Maximize2, Droplets, Wrench, PaintBucket, Layers, WashingMachine } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useBookingStore } from "@/lib/store";

const packages = [
  { id: "classic", name: "Classic", nameHe: "ניקיון שוטף", price: 219, icon: Home },
  { id: "premium", name: "Premium", nameHe: "ניקיון יסודי", price: 329, icon: Star },
  { id: "deluxe", name: "Deluxe", nameHe: "ניקיון עמוק", price: 499, icon: Crown, popular: true },
  { id: "master", name: "Master", nameHe: "שירות מלא", price: 799, icon: Gem },
];

const additions = [
  { id: "windows", name: "חלונות", price: 80, icon: Maximize2 },
  { id: "disinfection", name: "חיטוי וריסוס", price: 120, icon: Droplets },
  { id: "repairs", name: "תיקונים", price: 150, icon: Wrench },
  { id: "painting", name: "צבע", price: 200, icon: PaintBucket },
  { id: "floors", name: "שיוף רצפה", price: 180, icon: Layers },
  { id: "laundry", name: "כביסה", price: 60, icon: WashingMachine },
];

export function ServiceStep() {
  const { packageId, setPackage, additions: selectedAdditions, toggleAddition, setStep, total, discount } = useBookingStore();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-navy mb-2 text-center">בחרו רמת ניקיון</h2>
      <p className="text-navy/50 text-center mb-8">בחרו את החבילה המתאימה והוסיפו שירותים</p>

      {/* Package selection */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {packages.map((pkg) => {
          const Icon = pkg.icon;
          const isSelected = packageId === pkg.id;
          return (
            <button
              key={pkg.id}
              onClick={() => setPackage(pkg.id)}
              className={`relative p-4 rounded-2xl border-2 text-center transition-all ${
                isSelected
                  ? "border-gold bg-gold/5 shadow-lg shadow-gold/10"
                  : "border-gray-200 bg-white hover:border-gold/40"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                  <Badge variant="popular">פופולרי</Badge>
                </div>
              )}
              <Icon size={24} className={isSelected ? "text-gold mx-auto mb-2" : "text-navy/40 mx-auto mb-2"} />
              <div className="font-bold text-navy text-sm">{pkg.name}</div>
              <div className="text-xs text-navy/50 mt-0.5">{pkg.nameHe}</div>
              <div className="text-lg font-black text-navy mt-2">₪{pkg.price}</div>
              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-gold rounded-full flex items-center justify-center">
                  <Check size={12} className="text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Additions */}
      <h3 className="font-bold text-navy mb-4">תוספות (אופציונלי)</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
        {additions.map((addition) => {
          const Icon = addition.icon;
          const isSelected = selectedAdditions.includes(addition.id);
          return (
            <button
              key={addition.id}
              onClick={() => toggleAddition(addition.id)}
              className={`p-3 rounded-xl border-2 text-center transition-all ${
                isSelected
                  ? "border-gold bg-gold/5"
                  : "border-gray-200 bg-white hover:border-gold/40"
              }`}
            >
              <Icon size={20} className={isSelected ? "text-gold mx-auto mb-1" : "text-navy/40 mx-auto mb-1"} />
              <div className="font-medium text-navy text-sm">{addition.name}</div>
              <div className="text-xs text-navy/40">+₪{addition.price}</div>
              {isSelected && (
                <Check size={14} className="text-gold mx-auto mt-1" />
              )}
            </button>
          );
        })}
      </div>

      {/* Price summary */}
      {packageId && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 mb-8 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-navy/60 text-sm">סה&quot;כ</span>
            <span className="text-2xl font-black text-navy">₪{total}</span>
          </div>
          {discount > 0 && (
            <div className="text-xs text-gold font-medium">כולל {discount}% הנחה</div>
          )}
        </motion.div>
      )}

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setStep(1)}>
          חזרה
        </Button>
        <Button variant="gold" size="lg" onClick={() => setStep(3)} disabled={!packageId}>
          המשך לבחירת זמן
        </Button>
      </div>
    </motion.div>
  );
}
