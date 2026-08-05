"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  CheckCircle2,
  TrendingUp,
  Users,
  AlertTriangle,
  Zap,
  DollarSign,
} from "lucide-react";
import { useAdminStore, calculateKPIs } from "@/lib/admin-store";
import { StatusBadge } from "@/components/admin/StatusBadge";
import Link from "next/link";

export default function AdminDashboard() {
  const { bookings, employees, liveEvents } = useAdminStore();
  const kpis = calculateKPIs(bookings);

  const pendingBookings = bookings.filter((b) => b.status === "pending");
  const availableEmployees = employees.filter((e) => e.status === "available");

  return (
    <div className="space-y-6">
      {/* Page title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">דשבורד</h1>
          <p className="text-white/40 text-sm mt-0.5">סקירה כללית של המערכת</p>
        </div>
        <div className="text-white/30 text-xs">
          {new Date().toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "הזמנות היום", value: kpis.todayBookings, icon: CalendarDays, color: "text-blue-400", bg: "bg-blue-400/10" },
          { label: "ממתינים לשיבוץ", value: kpis.pendingDispatch, icon: Clock, color: "text-amber-400", bg: "bg-amber-400/10" },
          { label: "שירותים פעילים", value: kpis.activeServices, icon: Zap, color: "text-green-400", bg: "bg-green-400/10" },
          { label: "הכנסות החודש", value: `₪${kpis.totalRevenue.toLocaleString()}`, icon: DollarSign, color: "text-gold", bg: "bg-gold/10" },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-navy/80 border border-white/[0.06] rounded-xl p-4 hover:border-gold/20 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${kpi.bg}`}>
                  <Icon size={18} className={kpi.color} />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{kpi.value}</div>
              <div className="text-white/40 text-xs mt-0.5">{kpi.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Second row: Completion rate + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Completion Rate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-navy/80 border border-white/[0.06] rounded-xl p-5"
        >
          <h3 className="text-white/60 text-sm font-medium mb-4">אחוז השלמה</h3>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-white/[0.06]"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <motion.path
                  className="text-green-400"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray={`${kpis.completionRate}, 100`}
                  initial={{ strokeDasharray: "0, 100" }}
                  animate={{ strokeDasharray: `${kpis.completionRate}, 100` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-sm">{kpis.completionRate}%</span>
              </div>
            </div>
            <div>
              <div className="text-white text-lg font-bold">{kpis.completedTotal} הושלמו</div>
              <div className="text-white/40 text-xs">דירוג ממוצע: {kpis.avgRating} ⭐</div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-navy/80 border border-white/[0.06] rounded-xl p-5"
        >
          <h3 className="text-white/60 text-sm font-medium mb-4">פעולות מהירות</h3>
          <div className="space-y-2">
            <Link href="/admin/bookings" className="flex items-center gap-3 p-2.5 rounded-lg bg-amber-400/5 border border-amber-400/10 hover:border-amber-400/30 transition-colors">
              <AlertTriangle size={16} className="text-amber-400" />
              <span className="text-white/70 text-sm">{kpis.pendingDispatch} הזמנות ללא שיבוץ</span>
            </Link>
            <Link href="/admin/employees" className="flex items-center gap-3 p-2.5 rounded-lg bg-green-400/5 border border-green-400/10 hover:border-green-400/30 transition-colors">
              <Users size={16} className="text-green-400" />
              <span className="text-white/70 text-sm">{availableEmployees.length} עובדים זמינים</span>
            </Link>
            <Link href="/admin/calendar" className="flex items-center gap-3 p-2.5 rounded-lg bg-blue-400/5 border border-blue-400/10 hover:border-blue-400/30 transition-colors">
              <CalendarDays size={16} className="text-blue-400" />
              <span className="text-white/70 text-sm">צפה ביומן השבועי</span>
            </Link>
          </div>
        </motion.div>

        {/* Worker availability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-navy/80 border border-white/[0.06] rounded-xl p-5"
        >
          <h3 className="text-white/60 text-sm font-medium mb-4">זמינות עובדים</h3>
          <div className="space-y-2">
            {employees.slice(0, 5).map((emp) => (
              <div key={emp.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gold/10 flex items-center justify-center text-gold text-[10px] font-bold">
                    {emp.avatar}
                  </div>
                  <span className="text-white/70 text-xs">{emp.name}</span>
                </div>
                <StatusBadge status={emp.status} type="employee" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Live Feed + Recent Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Live Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-navy/80 border border-white/[0.06] rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <h3 className="text-white/60 text-sm font-medium">פעילות חיה</h3>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto no-scrollbar">
            {liveEvents.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 pb-3 border-b border-white/[0.04] last:border-0"
              >
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  event.type === "service_completed" ? "bg-green-400" :
                  event.type === "booking_created" ? "bg-blue-400" :
                  event.type === "payment_received" ? "bg-gold" :
                  event.type === "issue_reported" ? "bg-red-400" :
                  "bg-white/30"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-white/70 text-xs truncate">{event.message}</p>
                  <p className="text-white/30 text-[10px] mt-0.5">
                    {new Date(event.timestamp).toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-navy/80 border border-white/[0.06] rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white/60 text-sm font-medium">הזמנות אחרונות</h3>
            <Link href="/admin/bookings" className="text-gold text-xs hover:underline">הכל →</Link>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto no-scrollbar">
            {bookings.slice(0, 8).map((booking, i) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="text-white/60 text-xs font-mono shrink-0">{booking.id}</div>
                  <div className="min-w-0">
                    <div className="text-white/80 text-xs font-medium truncate">{booking.customerName}</div>
                    <div className="text-white/30 text-[10px]">{booking.packageName.split("—")[0]}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-white/50 text-[10px]">₪{booking.total}</span>
                  <StatusBadge status={booking.status} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
