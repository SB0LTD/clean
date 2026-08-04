"use client";

import { motion } from "framer-motion";
import { Check, MapPin, Calendar, Clock, Sparkles, Phone, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useBookingStore } from "@/lib/store";
import Link from "next/link";

const PACKAGE_NAMES: Record<string, string> = {
  classic: "Classic — ניקיון שוטף",
  premium: "Premium — ניקיון יסודי",
  deluxe: "Deluxe — ניקיון עמוק",
  master: "Master — שירות מלא",
};

const timeLabels: Record<string, string> = {
  "morning-early": "08:00–10:00",
  morning: "10:00–12:00",
  noon: "12:00–14:00",
  afternoon: "14:00–16:00",
  evening: "16:00–18:00",
};

export function ConfirmationStep() {
  const { property, packageId, date, timeSlot, total } = useBookingStore();

  const formattedDate = date
    ? new Date(date).toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" })
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-lg mx-auto text-center"
    >
      {/* Success animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <Check size={40} className="text-white" />
      </motion.div>

      <h2 className="text-3xl font-black text-navy mb-2">ההזמנה אושרה!</h2>
      <p className="text-navy/50 mb-8">
        הזמנתך התקבלה ואושרה. צוות מקצועי ייצור איתך קשר לפני ההגעה.
      </p>

      {/* Booking reference */}
      <div className="inline-flex items-center gap-2 bg-navy/5 rounded-full px-5 py-2 mb-8">
        <span className="text-navy/50 text-sm">מספר הזמנה:</span>
        <span className="font-bold text-navy">SB0-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
      </div>

      {/* Summary card */}
      <Card hover={false} className="text-right mb-8">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-navy/40">מיקום</div>
              <div className="font-medium text-navy">
                {property.building === "leonardo" ? "מגדל לאונרדו" : property.address || ""}
                {property.apartment ? ` — דירה ${property.apartment}` : ""}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Sparkles size={18} className="text-gold shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-navy/40">שירות</div>
              <div className="font-medium text-navy">{packageId ? PACKAGE_NAMES[packageId] : ""}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar size={18} className="text-gold shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-navy/40">תאריך ושעה</div>
              <div className="font-medium text-navy">
                {formattedDate} • {timeSlot ? timeLabels[timeSlot] : ""}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
            <span className="text-navy/60">סה&quot;כ שולם</span>
            <span className="text-xl font-black text-navy">₪{total}</span>
          </div>
        </div>
      </Card>

      {/* Status */}
      <Card hover={false} className="mb-8 bg-green-50 border-green-200">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          <div className="text-right">
            <div className="font-semibold text-green-800">ההזמנה אושרה</div>
            <div className="text-xs text-green-600">צוות מקצועי מוקצה כעת</div>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/account">
          <Button variant="navy" size="md">
            צפה בהזמנות שלי
          </Button>
        </Link>
        <Link href="/">
          <Button variant="ghost" size="md" icon={<ArrowLeft size={16} />}>
            חזרה לדף הבית
          </Button>
        </Link>
      </div>

      {/* Support */}
      <div className="mt-8 flex items-center justify-center gap-2 text-navy/40 text-sm">
        <Phone size={14} />
        <span>צריכים עזרה? שירות לקוחות אנושי זמין לכם</span>
      </div>
    </motion.div>
  );
}
