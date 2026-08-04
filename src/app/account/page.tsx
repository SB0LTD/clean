"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  MapPin,
  Calendar,
  CreditCard,
  Repeat,
  Star,
  Clock,
  ChevronLeft,
  Home,
  Phone,
  Settings,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

type Tab = "bookings" | "properties" | "plans" | "payments";

const mockBookings = [
  {
    id: "SB0-A3F2K9",
    package: "Deluxe — ניקיון עמוק",
    date: "12 באוגוסט 2026",
    time: "10:00–12:00",
    status: "confirmed",
    statusLabel: "מאושר",
    property: "מגדל לאונרדו — דירה 42",
    total: 449,
  },
  {
    id: "SB0-B7H4M2",
    package: "Premium — ניקיון יסודי",
    date: "5 באוגוסט 2026",
    time: "14:00–16:00",
    status: "completed",
    statusLabel: "הושלם",
    property: "מגדל לאונרדו — דירה 42",
    total: 296,
  },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>("bookings");

  const tabs = [
    { id: "bookings" as Tab, label: "הזמנות", icon: Calendar },
    { id: "properties" as Tab, label: "נכסים", icon: Home },
    { id: "plans" as Tab, label: "מנויים", icon: Repeat },
    { id: "payments" as Tab, label: "תשלומים", icon: CreditCard },
  ];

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
            <div>
              <h1 className="text-xl font-bold text-navy">החשבון שלי</h1>
              <p className="text-sm text-navy/50">ניהול הזמנות, נכסים ומנויים</p>
            </div>
            <div className="mr-auto">
              <Link href="/book">
                <Button variant="gold" size="sm">
                  הזמנה חדשה
                </Button>
              </Link>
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
              {/* Quick re-order */}
              <Card hover={false} className="bg-gold/5 border-gold/20">
                <div className="flex items-center gap-3">
                  <Repeat size={20} className="text-gold" />
                  <div className="flex-1">
                    <div className="font-semibold text-navy text-sm">הזמנה חוזרת בקליק</div>
                    <div className="text-xs text-navy/50">Deluxe • מגדל לאונרדו דירה 42</div>
                  </div>
                  <Link href="/book?package=deluxe&building=leonardo&discount=10">
                    <Button variant="gold" size="sm">
                      הזמן שוב
                    </Button>
                  </Link>
                </div>
              </Card>

              {/* Booking list */}
              {mockBookings.map((booking) => (
                <Card key={booking.id} hover={false}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-bold text-navy">{booking.package}</div>
                      <div className="text-xs text-navy/50 mt-0.5">{booking.property}</div>
                    </div>
                    <Badge variant={booking.status === "confirmed" ? "success" : "navy"}>
                      {booking.statusLabel}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-navy/60">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {booking.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {booking.time}
                    </span>
                    <span className="mr-auto font-bold text-navy">₪{booking.total}</span>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="ghost" size="sm">פרטים</Button>
                    <Button variant="ghost" size="sm">
                      <Phone size={14} />
                      תמיכה
                    </Button>
                  </div>
                </Card>
              ))}
            </motion.div>
          )}

          {/* Properties tab */}
          {activeTab === "properties" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <Card hover={false}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                    <MapPin size={20} className="text-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-navy">מגדל לאונרדו — דירה 42</div>
                    <div className="text-xs text-navy/50 mt-1">קומה 12 • 4 חדרים • 2 חדרי רחצה • מרפסת</div>
                    <div className="text-xs text-navy/40 mt-1">100 מ&quot;ר • באר שבע</div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Settings size={14} />
                  </Button>
                </div>
              </Card>

              <Button variant="outline" size="md" className="w-full">
                <Home size={16} />
                הוסף נכס חדש
              </Button>
            </motion.div>
          )}

          {/* Plans tab */}
          {activeTab === "plans" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <Card hover={false} highlight>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                    <Star size={20} className="text-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-navy">Bi-Weekly — Premium</div>
                    <div className="text-xs text-navy/50 mt-1">ביקור כל שבועיים • יום שלישי</div>
                    <div className="flex items-center gap-3 mt-2">
                      <Badge variant="success">פעיל</Badge>
                      <span className="text-xs text-navy/40">הביקור הבא: 12 באוגוסט</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-navy">₪296</div>
                    <div className="text-xs text-navy/40">לביקור</div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 border-t border-gray-100 pt-4">
                  <Button variant="ghost" size="sm">ניהול</Button>
                  <Button variant="ghost" size="sm">הקפאה</Button>
                  <Button variant="ghost" size="sm">שדרוג</Button>
                </div>
              </Card>

              <Link href="/book?plan=weekly">
                <Button variant="outline" size="md" className="w-full">
                  <Repeat size={16} />
                  הוסף תכנית חדשה
                </Button>
              </Link>
            </motion.div>
          )}

          {/* Payments tab */}
          {activeTab === "payments" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <Card hover={false}>
                <div className="flex items-center gap-3">
                  <CreditCard size={20} className="text-navy/40" />
                  <div className="flex-1">
                    <div className="font-medium text-navy" dir="ltr">•••• •••• •••• 4242</div>
                    <div className="text-xs text-navy/50">Visa • תוקף 12/28</div>
                  </div>
                  <Badge variant="navy">ברירת מחדל</Badge>
                </div>
              </Card>

              <Button variant="outline" size="md" className="w-full">
                <CreditCard size={16} />
                הוסף אמצעי תשלום
              </Button>

              <div className="mt-6">
                <h3 className="font-bold text-navy mb-3">חשבוניות וקבלות</h3>
                {mockBookings.map((b) => (
                  <div key={b.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div>
                      <div className="text-sm font-medium text-navy">{b.package}</div>
                      <div className="text-xs text-navy/40">{b.date}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-navy text-sm">₪{b.total}</span>
                      <Button variant="ghost" size="sm">
                        <ChevronLeft size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
