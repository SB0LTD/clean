"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ArrowLeft, Phone, Loader2, UserPlus, Mail, User as UserIcon } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getPayment } from "@/lib/sb0pay";
import { useUserStore } from "@/lib/user-store";
import { useBookingStore } from "@/lib/store";
import { createBooking } from "@/lib/firestore";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();
  const { isAuthenticated, user, register, addBooking, addProperty, initialize } = useUserStore();
  const bookingState = useBookingStore();
  const [loading, setLoading] = useState(true);
  const [bookingSaved, setBookingSaved] = useState(false);

  // Registration form state
  const [showRegister, setShowRegister] = useState(false);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    initialize();

    // Save the booking from the current booking state
    const timer = setTimeout(() => {
      if (!bookingSaved && bookingState.packageId) {
        const PACKAGE_NAMES: Record<string, string> = {
          classic: "Classic — ניקיון שוטף",
          premium: "Premium — ניקיון יסודי",
          deluxe: "Deluxe — ניקיון עמוק",
          master: "Master — שירות מלא",
        };

        addBooking({
          packageId: bookingState.packageId,
          packageName: PACKAGE_NAMES[bookingState.packageId] || bookingState.packageId,
          additions: bookingState.additions,
          date: bookingState.date || new Date().toISOString().split("T")[0],
          timeSlot: bookingState.timeSlot || "morning",
          building: bookingState.property.building || "",
          address: bookingState.property.address || bookingState.property.building === "leonardo" ? "מגדל לאונרדו, באר שבע" : "",
          apartment: bookingState.property.apartment || "",
          floor: bookingState.property.floor || "",
          rooms: bookingState.property.rooms || 3,
          total: bookingState.total,
          status: "completed",
          couponCode: bookingState.couponCode,
        });

        // Also write to Firestore so admin dashboard sees it immediately
        createBooking({
          customerName: "",
          customerEmail: "",
          customerPhone: "",
          packageId: bookingState.packageId,
          packageName: PACKAGE_NAMES[bookingState.packageId] || bookingState.packageId,
          additions: bookingState.additions,
          date: bookingState.date || new Date().toISOString().split("T")[0],
          timeSlot: bookingState.timeSlot || "morning",
          building: bookingState.property.building || "",
          address: bookingState.property.address || (bookingState.property.building === "leonardo" ? "מגדל לאונרדו, באר שבע" : ""),
          apartment: bookingState.property.apartment || "",
          floor: bookingState.property.floor || "",
          rooms: bookingState.property.rooms || 3,
          total: bookingState.total,
          status: "pending",
          assignedEmployee: null,
          couponCode: bookingState.couponCode || null,
          discount: bookingState.discount || bookingState.couponDiscount || 0,
          notes: "",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          completedAt: null,
          isBusinessBooking: false,
        }).catch(console.error);

        // Add event to Firestore live feed
        import("@/lib/firestore").then(({ addEvent }) => {
          addEvent({
            type: "booking_created",
            message: `הזמנה חדשה — ${PACKAGE_NAMES[bookingState.packageId || "classic"]?.split("—")[0]?.trim()}, ${bookingState.property.address || "מגדל לאונרדו"}`,
            timestamp: new Date().toISOString(),
          }).catch(console.error);
          addEvent({
            type: "payment_received",
            message: `תשלום ₪${bookingState.total} התקבל`,
            timestamp: new Date().toISOString(),
          }).catch(console.error);
        });

        // Save property
        if (bookingState.property.address || bookingState.property.building) {
          addProperty({
            address: bookingState.property.address || "מגדל לאונרדו, באר שבע",
            building: bookingState.property.building,
            apartment: bookingState.property.apartment,
            floor: bookingState.property.floor,
            rooms: bookingState.property.rooms,
            bathrooms: bookingState.property.bathrooms,
            size: bookingState.property.size,
            balcony: bookingState.property.balcony,
            coordinates: bookingState.property.coordinates,
          });
        }

        setBookingSaved(true);
      }
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleRegister = () => {
    if (regName && regEmail) {
      register({
        name: regName,
        email: regEmail,
        phone: regPhone,
        createdAt: new Date().toISOString(),
      });
      setRegistered(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 size={32} className="text-gold animate-spin" />
        <p className="text-navy/60">מאשר את ההזמנה...</p>
      </div>
    );
  }

  const bookingRef = `SB0-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-lg mx-auto text-center py-8 pt-24 px-4"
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

      <h1 className="text-3xl font-black text-navy mb-2">ההזמנה אושרה!</h1>
      <p className="text-navy/50 mb-6">
        התשלום התקבל בהצלחה. צוות מקצועי ייצור איתך קשר לפני ההגעה.
      </p>

      {/* Booking reference */}
      <div className="inline-flex items-center gap-2 bg-navy/5 rounded-full px-5 py-2 mb-6">
        <span className="text-navy/50 text-sm">מספר הזמנה:</span>
        <span className="font-bold text-navy">{bookingRef}</span>
      </div>

      {/* Status */}
      <Card hover={false} className="mb-6 bg-green-50 border-green-200">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          <div className="text-right">
            <div className="font-semibold text-green-800 text-sm">תשלום התקבל — ההזמנה מאושרת</div>
            <div className="text-xs text-green-600">צוות מקצועי מוקצה כעת להזמנתך</div>
          </div>
        </div>
      </Card>

      {/* Registration offer — only if not already registered */}
      {!isAuthenticated && !registered && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          {!showRegister ? (
            <Card hover={false} className="border-gold/20 bg-gold/5">
              <div className="text-center">
                <UserPlus size={24} className="text-gold mx-auto mb-2" />
                <h3 className="font-bold text-navy text-sm mb-1">צרו חשבון לנוחיותכם</h3>
                <p className="text-navy/50 text-xs mb-3">
                  שמרו את פרטי הנכס, צפו בהיסטוריית הזמנות, והזמינו בקליק אחד בפעם הבאה
                </p>
                <Button variant="gold" size="sm" onClick={() => setShowRegister(true)}>
                  צרו חשבון
                </Button>
              </div>
            </Card>
          ) : (
            <Card hover={false} className="border-gold/20">
              <h3 className="font-bold text-navy text-sm mb-3 flex items-center gap-2">
                <UserPlus size={16} className="text-gold" />
                יצירת חשבון
              </h3>
              <div className="space-y-3 text-right">
                <div>
                  <label className="block text-xs font-medium text-navy/70 mb-1">שם מלא</label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="ישראל ישראלי"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-navy text-sm focus:border-gold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy/70 mb-1">אימייל</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-navy text-sm focus:border-gold outline-none"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy/70 mb-1">טלפון (אופציונלי)</label>
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="050-000-0000"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-navy text-sm focus:border-gold outline-none"
                    dir="ltr"
                  />
                </div>
                <Button variant="gold" size="md" className="w-full" onClick={handleRegister} disabled={!regName || !regEmail}>
                  צור חשבון
                </Button>
              </div>
            </Card>
          )}
        </motion.div>
      )}

      {/* Registered confirmation */}
      {registered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6"
        >
          <Card hover={false} className="bg-green-50 border-green-200">
            <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
              <Check size={16} />
              <span>החשבון נוצר בהצלחה! תוכלו לנהל הזמנות מדף החשבון.</span>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {(isAuthenticated || registered) && (
          <Link href="/account/">
            <Button variant="navy" size="md">
              צפה בהזמנות שלי
            </Button>
          </Link>
        )}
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

export default function BookingSuccessPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-cream min-h-screen">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          <SuccessContent />
        </Suspense>
      </main>
    </>
  );
}
