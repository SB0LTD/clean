"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  MapPin,
  Calendar,
  CreditCard,
  Repeat,
  Clock,
  Home,
  Phone,
  LogOut,
  Mail,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useUserStore } from "@/lib/user-store";
import Link from "next/link";

type Tab = "bookings" | "properties" | "payments";

const TIME_LABELS: Record<string, string> = {
  "morning-early": "08:00–10:00",
  morning: "10:00–12:00",
  noon: "12:00–14:00",
  afternoon: "14:00–16:00",
  evening: "16:00–18:00",
};

export default function AccountPage() {
  const { isAuthenticated, user, bookings, properties, initialize, logout } = useUserStore();
  const [activeTab, setActiveTab] = useState<Tab>("bookings");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    initialize();
    setMounted(true);
  }, [initialize]);

  if (!mounted) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-cream min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
        </main>
      </>
    );
  }

  // ─── Not authenticated: show login/register prompt ───────────────
  if (!isAuthenticated) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-cream min-h-screen pt-24 pb-16">
          <div className="max-w-md mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 bg-navy/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <User size={28} className="text-navy/30" />
              </div>
              <h1 className="text-2xl font-bold text-navy mb-2">החשבון שלי</h1>
              <p className="text-navy/50 text-sm mb-8">
                עדיין אין לכם חשבון? השלימו הזמנה ראשונה ותוכלו ליצור חשבון לניהול הזמנות עתידיות.
              </p>

              <div className="space-y-3">
                <Link href="/book/">
                  <Button variant="gold" size="lg" className="w-full">
                    הזמנה ראשונה — התחילו כאן
                  </Button>
                </Link>
                <p className="text-navy/30 text-xs">
                  חשבון נוצר אוטומטית לאחר השלמת הזמנה ותשלום
                </p>
              </div>
            </motion.div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // ─── Authenticated: show real account data ───────────────────────
  const tabs = [
    { id: "bookings" as Tab, label: "הזמנות", icon: Calendar },
    { id: "properties" as Tab, label: "נכסים", icon: Home },
    { id: "payments" as Tab, label: "תשלומים", icon: CreditCard },
  ];

  const lastBooking = bookings.length > 0 ? bookings[bookings.length - 1] : null;

  return (
    <>
      <Header />
      <main className="flex-1 bg-cream min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
          {/* Profile header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center">
              <User size={24} className="text-gold" />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-navy">{user?.name || "החשבון שלי"}</h1>
              <p className="text-sm text-navy/50 flex items-center gap-2">
                <Mail size={12} />
                {user?.email}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/book/">
                <Button variant="gold" size="sm">
                  הזמנה חדשה
                </Button>
              </Link>
              <button
                onClick={logout}
                className="p-2 text-navy/30 hover:text-red-500 transition-colors"
                title="התנתק"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? "bg-navy text-white"
                      : "bg-white text-navy/60 border border-gray-200 hover:border-gold/40"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                  {tab.id === "bookings" && bookings.length > 0 && (
                    <span className="bg-gold/20 text-gold text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {bookings.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Bookings tab */}
          {activeTab === "bookings" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Quick re-order (only if has previous bookings) */}
              {lastBooking && (
                <Card hover={false} className="bg-gold/5 border-gold/20">
                  <div className="flex items-center gap-3">
                    <Repeat size={20} className="text-gold" />
                    <div className="flex-1">
                      <div className="font-semibold text-navy text-sm">הזמנה חוזרת בקליק</div>
                      <div className="text-xs text-navy/50">
                        {lastBooking.packageName?.split("—")[0]} • {lastBooking.address}
                      </div>
                    </div>
                    <Link href={`/book/?package=${lastBooking.packageId}&building=${lastBooking.building}`}>
                      <Button variant="gold" size="sm">
                        הזמן שוב
                      </Button>
                    </Link>
                  </div>
                </Card>
              )}

              {/* Booking list */}
              {bookings.length > 0 ? (
                bookings.map((booking) => (
                  <Card key={booking.id} hover={false}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-bold text-navy text-sm">{booking.packageName}</div>
                        <div className="text-xs text-navy/50 mt-0.5">{booking.address}{booking.apartment ? ` — דירה ${booking.apartment}` : ""}</div>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        booking.status === "completed" ? "bg-green-100 text-green-700" :
                        booking.status === "pending" ? "bg-amber-100 text-amber-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {booking.status === "completed" ? "הושלם" : booking.status === "pending" ? "ממתין" : "בוטל"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-navy/60">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(booking.date).toLocaleDateString("he-IL", { day: "numeric", month: "short" })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {TIME_LABELS[booking.timeSlot] || booking.timeSlot}
                      </span>
                      <span className="mr-auto font-bold text-navy">₪{booking.total}</span>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <Calendar size={32} className="text-navy/10 mx-auto mb-3" />
                  <p className="text-navy/40 text-sm">אין הזמנות עדיין</p>
                  <Link href="/book/">
                    <Button variant="gold" size="md" className="mt-4">
                      הזמנה ראשונה
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          )}

          {/* Properties tab */}
          {activeTab === "properties" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {properties.length > 0 ? (
                properties.map((prop) => (
                  <Card key={prop.id} hover={false}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                        <MapPin size={20} className="text-gold" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-navy text-sm">{prop.address}</div>
                        <div className="text-xs text-navy/50 mt-1">
                          {prop.apartment && `דירה ${prop.apartment}`}
                          {prop.floor && ` • קומה ${prop.floor}`}
                          {prop.rooms && ` • ${prop.rooms} חדרים`}
                          {prop.balcony && " • מרפסת"}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <Home size={32} className="text-navy/10 mx-auto mb-3" />
                  <p className="text-navy/40 text-sm">אין נכסים שמורים</p>
                  <p className="text-navy/30 text-xs mt-1">נכסים יישמרו אוטומטית לאחר הזמנה</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Payments tab */}
          {activeTab === "payments" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {bookings.filter(b => b.status === "completed").length > 0 ? (
                <>
                  <h3 className="font-bold text-navy text-sm">היסטוריית תשלומים</h3>
                  {bookings.filter(b => b.status === "completed").map((b) => (
                    <div key={b.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                      <div>
                        <div className="text-sm font-medium text-navy">{b.packageName?.split("—")[0]}</div>
                        <div className="text-xs text-navy/40">
                          {new Date(b.createdAt).toLocaleDateString("he-IL", { day: "numeric", month: "short", year: "numeric" })}
                        </div>
                      </div>
                      <span className="font-bold text-navy">₪{b.total}</span>
                    </div>
                  ))}
                </>
              ) : (
                <div className="text-center py-12">
                  <CreditCard size={32} className="text-navy/10 mx-auto mb-3" />
                  <p className="text-navy/40 text-sm">אין תשלומים קודמים</p>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
