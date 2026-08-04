"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Shield, MapPin, Calendar, Sparkles, Building, Receipt, AlertCircle, Check, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useBookingStore, validateCoupon } from "@/lib/store";
import { createPayment } from "@/lib/sb0pay";

const PACKAGE_NAMES: Record<string, string> = {
  classic: "Classic — ניקיון שוטף",
  premium: "Premium — ניקיון יסודי",
  deluxe: "Deluxe — ניקיון עמוק",
  master: "Master — שירות מלא",
};

const ADDITION_NAMES: Record<string, string> = {
  windows: "חלונות",
  disinfection: "חיטוי וריסוס",
  repairs: "תיקונים",
  painting: "צבע",
  floors: "שיוף רצפה",
  laundry: "כביסה",
};

const ADDITION_PRICES: Record<string, number> = {
  windows: 80,
  disinfection: 120,
  repairs: 150,
  painting: 200,
  floors: 180,
  laundry: 60,
};

const timeLabels: Record<string, string> = {
  "morning-early": "08:00–10:00",
  morning: "10:00–12:00",
  noon: "12:00–14:00",
  afternoon: "14:00–16:00",
  evening: "16:00–18:00",
};

export function CheckoutStep() {
  const {
    property,
    packageId,
    additions,
    date,
    timeSlot,
    basePrice,
    discount,
    couponCode,
    couponDiscount,
    total,
    isBusinessBooking,
    setBusinessBooking,
    setCoupon,
    setStep,
  } = useBookingStore();

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [promoCode, setPromoCode] = useState(couponCode || "");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(
    couponCode ? `קופון ${couponCode} הופעל` : null
  );

  const effectiveDiscount = Math.max(discount, couponDiscount);

  const formattedDate = date
    ? new Date(date).toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" })
    : "";

  const handleApplyCoupon = () => {
    setCouponError(null);
    setCouponSuccess(null);

    if (!promoCode.trim()) {
      setCouponError("הזינו קוד קופון");
      return;
    }

    const result = validateCoupon(promoCode);
    if (result.valid) {
      setCoupon(promoCode.trim().toUpperCase(), result.discount);
      setCouponSuccess(result.label);
      setCouponError(null);
    } else {
      setCoupon(null, 0);
      setCouponError("קוד קופון לא תקין");
      setCouponSuccess(null);
    }
  };

  const handlePay = async () => {
    // If total is 0 (SB0FREE), skip payment and go to success
    if (total === 0) {
      window.location.href = `/book/success/?coupon=${couponCode}&free=true`;
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      // Build line items for SB0Pay — no negative prices
      const discountMultiplier = effectiveDiscount > 0 ? (1 - effectiveDiscount / 100) : 1;

      const lineItems: { name: string; price: number; quantity: number; includesVat: boolean }[] = [];

      // Package item with discount applied
      const packagePrice = Math.round(basePrice * discountMultiplier * 100) / 100;
      lineItems.push({
        name: packageId ? PACKAGE_NAMES[packageId]?.split("—")[0]?.trim() || "ניקיון" : "ניקיון",
        price: packagePrice,
        quantity: 1,
        includesVat: true,
      });

      // Additions with discount applied
      for (let i = 0; i < additions.length; i++) {
        const addPrice = Math.round((ADDITION_PRICES[additions[i]] || 0) * discountMultiplier * 100) / 100;
        lineItems.push({
          name: ADDITION_NAMES[additions[i]] || additions[i],
          price: addPrice,
          quantity: 1,
          includesVat: true,
        });
      }

      // Ensure line items sum matches total exactly (fix rounding)
      const lineItemsSum = lineItems.reduce((s, item) => s + item.price * item.quantity, 0);
      const diff = Math.round((total - lineItemsSum) * 100) / 100;
      if (Math.abs(diff) > 0 && lineItems.length > 0) {
        lineItems[0].price = Math.round((lineItems[0].price + diff) * 100) / 100;
      }

      const locationName = property.building === "leonardo"
        ? `מגדל לאונרדו${property.apartment ? ` דירה ${property.apartment}` : ""}`
        : property.address || "נכס";

      const description = `${packageId ? PACKAGE_NAMES[packageId] : "ניקיון"} | ${locationName} | ${formattedDate}`;

      // Create payment via SB0Pay
      const payment = await createPayment({
        amount: total,
        currency: "ILS",
        language: "he",
        description,
        lineItems,
        customerEmail: customerEmail || undefined,
        customerName: customerName || undefined,
        customerPhone: customerPhone || undefined,
        maxInstallments: total >= 300 ? 3 : 1,
        metadata: {
          bookingPackage: packageId || "",
          bookingDate: date || "",
          bookingTime: timeSlot || "",
          buildingContext: property.building || "",
          apartment: property.apartment || "",
          floor: property.floor || "",
          rooms: String(property.rooms || ""),
          additions: additions.join(","),
          couponCode: couponCode || "",
          discountPercent: String(effectiveDiscount),
        },
      });

      // Redirect to SB0Pay payment page
      if (payment.paymentUrl) {
        window.location.href = payment.paymentUrl;
      } else {
        throw new Error("No payment URL received");
      }
    } catch (err: any) {
      setError(err.message || "אירעה שגיאה בעת יצירת התשלום. נסו שוב.");
      setProcessing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-navy mb-2 text-center">סיכום ותשלום</h2>
      <p className="text-navy/50 text-center mb-8">בדקו את ההזמנה ושלמו באופן מאובטח דרך SB0Pay</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order summary */}
        <Card hover={false} className="order-2 lg:order-1">
          <h3 className="font-bold text-navy mb-4 flex items-center gap-2">
            <Receipt size={18} className="text-gold" />
            סיכום הזמנה
          </h3>

          <div className="space-y-4">
            {/* Location */}
            <div className="flex items-start gap-3 text-sm">
              <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-navy">
                  {property.building === "leonardo" ? "מגדל לאונרדו" : property.address || "נכס"}
                </div>
                {property.apartment && (
                  <div className="text-navy/50">
                    דירה {property.apartment}
                    {property.floor && `, קומה ${property.floor}`}
                    {property.rooms && ` • ${property.rooms} חדרים`}
                  </div>
                )}
              </div>
            </div>

            {/* Package */}
            <div className="flex items-start gap-3 text-sm">
              <Sparkles size={16} className="text-gold shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-navy">{packageId ? PACKAGE_NAMES[packageId] : ""}</div>
                {additions.length > 0 && (
                  <div className="text-navy/50 mt-1">
                    + {additions.map((a) => ADDITION_NAMES[a]).join(", ")}
                  </div>
                )}
              </div>
            </div>

            {/* Schedule */}
            <div className="flex items-start gap-3 text-sm">
              <Calendar size={16} className="text-gold shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-navy">{formattedDate}</div>
                <div className="text-navy/50">{timeSlot ? timeLabels[timeSlot] : ""}</div>
              </div>
            </div>
          </div>

          {/* Price breakdown */}
          <div className="border-t border-gray-100 mt-5 pt-5 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-navy/60">
                {packageId ? PACKAGE_NAMES[packageId]?.split("—")[0] : ""}
                {property.rooms ? ` (${property.rooms} חד׳)` : ""}
              </span>
              <span className="text-navy font-medium">₪{basePrice}</span>
            </div>
            {additions.map((a) => (
              <div key={a} className="flex justify-between text-sm">
                <span className="text-navy/60">{ADDITION_NAMES[a]}</span>
                <span className="text-navy font-medium">₪{ADDITION_PRICES[a]}</span>
              </div>
            ))}
            {effectiveDiscount > 0 && (
              <div className="flex justify-between text-sm text-gold">
                <span>
                  הנחה {effectiveDiscount}%
                  {couponCode && ` (${couponCode})`}
                </span>
                <span>
                  -₪{Math.round((basePrice + additions.reduce((s, a) => s + (ADDITION_PRICES[a] || 0), 0)) * effectiveDiscount / 100)}
                </span>
              </div>
            )}
            <div className="flex justify-between pt-3 border-t border-gray-100">
              <span className="font-bold text-navy">סה&quot;כ לתשלום</span>
              <span className="text-2xl font-black text-navy">
                {total === 0 ? "חינם" : `₪${total}`}
              </span>
            </div>
          </div>

          {/* Installments note */}
          {total >= 300 && (
            <div className="mt-3 text-xs text-navy/50 bg-navy/5 rounded-lg px-3 py-2">
              אפשרות תשלום עד 3 תשלומים ללא ריבית
            </div>
          )}
        </Card>

        {/* Customer details + Payment */}
        <div className="order-1 lg:order-2 space-y-4">
          {/* Business toggle */}
          <Card hover={false}>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isBusinessBooking}
                onChange={(e) => setBusinessBooking(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300 text-gold focus:ring-gold"
              />
              <div>
                <div className="font-medium text-navy flex items-center gap-2">
                  <Building size={16} />
                  הזמנה עסקית
                </div>
                <div className="text-xs text-navy/50">חשבונית מס ללא עלות נוספת</div>
              </div>
            </label>
          </Card>

          {/* Customer info */}
          <Card hover={false}>
            <h3 className="font-bold text-navy mb-3 text-sm">פרטי לקוח</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-navy/70 mb-1">שם מלא</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="ישראל ישראלי"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-navy"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy/70 mb-1">אימייל</label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-navy"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy/70 mb-1">טלפון</label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="050-000-0000"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-navy"
                  dir="ltr"
                />
              </div>
            </div>
          </Card>

          {/* Coupon code */}
          <Card hover={false}>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => {
                  setPromoCode(e.target.value);
                  setCouponError(null);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                placeholder="קוד קופון"
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-navy text-sm uppercase"
                dir="ltr"
              />
              <Button variant="navy" size="sm" onClick={handleApplyCoupon}>
                <Tag size={14} />
                הפעל
              </Button>
            </div>
            {couponError && (
              <div className="flex items-center gap-1.5 mt-2 text-red-500 text-xs">
                <AlertCircle size={12} />
                <span>{couponError}</span>
              </div>
            )}
            {couponSuccess && (
              <div className="flex items-center gap-1.5 mt-2 text-green-600 text-xs">
                <Check size={12} />
                <span>{couponSuccess}</span>
              </div>
            )}
          </Card>

          {/* Error message */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* SB0Pay button */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-center gap-2 mb-4">
              <img src="/logo.png" alt="SB0" className="h-6 w-6 rounded" />
              <span className="font-bold text-navy">SB0Pay</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium mr-2">
                <Shield size={10} className="inline ml-0.5" />
                מאובטח
              </span>
            </div>

            <Button
              variant="gold"
              size="xl"
              className="w-full"
              onClick={handlePay}
              loading={processing}
              pulse
              icon={<CreditCard size={20} />}
            >
              {processing ? "מעבד..." : total === 0 ? "אשר הזמנה (חינם)" : `שלם ₪${total}`}
            </Button>

            <p className="text-xs text-navy/40 text-center mt-3">
              {total === 0
                ? "ההזמנה תאושר ללא חיוב."
                : `תועברו לדף תשלום מאובטח של SB0Pay.${total >= 300 ? " אפשרות עד 3 תשלומים." : ""}`}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-start mt-6">
        <Button variant="ghost" onClick={() => setStep(3)}>
          חזרה
        </Button>
      </div>
    </motion.div>
  );
}
