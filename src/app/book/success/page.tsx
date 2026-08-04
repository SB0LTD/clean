"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Calendar, MapPin, ArrowLeft, Phone, Loader2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getPayment } from "@/lib/sb0pay";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();
  const [paymentData, setPaymentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const paymentId = searchParams.get("payment_id") || searchParams.get("id");
    if (paymentId) {
      getPayment(paymentId)
        .then((data) => {
          setPaymentData(data);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 size={32} className="text-gold animate-spin" />
        <p className="text-navy/60">מאמת את התשלום...</p>
      </div>
    );
  }

  const bookingRef = paymentData?.id
    ? paymentData.id.replace("txn_", "SB0-").toUpperCase().slice(0, 12)
    : `SB0-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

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
      <div className="inline-flex items-center gap-2 bg-navy/5 rounded-full px-5 py-2 mb-8">
        <span className="text-navy/50 text-sm">מספר הזמנה:</span>
        <span className="font-bold text-navy">{bookingRef}</span>
      </div>

      {/* Payment details */}
      {paymentData && (
        <Card hover={false} className="text-right mb-6">
          <div className="space-y-3">
            {paymentData.description && (
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <div className="font-medium text-navy">{paymentData.description}</div>
              </div>
            )}
            <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
              <span className="text-navy/60 text-sm">סה&quot;כ שולם</span>
              <span className="text-xl font-black text-navy">
                ₪{paymentData.amount}
              </span>
            </div>
          </div>
        </Card>
      )}

      {/* Status */}
      <Card hover={false} className="mb-8 bg-green-50 border-green-200">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          <div className="text-right">
            <div className="font-semibold text-green-800">תשלום התקבל — ההזמנה מאושרת</div>
            <div className="text-xs text-green-600">צוות מקצועי מוקצה כעת להזמנתך</div>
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
