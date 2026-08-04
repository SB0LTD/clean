"use client";

import { motion } from "framer-motion";
import {
  Radio,
  MapPin,
  Clock,
  User,
  CheckCircle2,
  ArrowLeft,
  Phone,
  Sparkles,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { StatusBadge } from "@/components/admin/StatusBadge";

const TIME_LABELS: Record<string, string> = {
  "morning-early": "08:00–10:00",
  morning: "10:00–12:00",
  noon: "12:00–14:00",
  afternoon: "14:00–16:00",
  evening: "16:00–18:00",
};

const TIMELINE_STEPS = [
  { status: "pending", label: "הזמנה התקבלה", icon: Clock },
  { status: "assigned", label: "עובד הוקצה", icon: User },
  { status: "in_progress", label: "שירות החל", icon: Sparkles },
  { status: "completed", label: "הושלם", icon: CheckCircle2 },
];

function getTimelineIndex(status: string): number {
  if (status === "pending") return 0;
  if (status === "assigned") return 1;
  if (status === "in_progress") return 2;
  if (status === "completed") return 3;
  return -1;
}

export default function TrackingPage() {
  const { bookings, employees, updateBookingStatus } = useAdminStore();

  const activeBookings = bookings.filter(
    (b) => b.status === "assigned" || b.status === "in_progress"
  );
  const todayBookings = bookings.filter(
    (b) => b.date === new Date().toISOString().split("T")[0]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-green-400/10 border border-green-400/20 rounded-full px-3 py-1">
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 bg-green-400 rounded-full"
            />
            <span className="text-green-400 text-xs font-semibold">מעקב חי</span>
          </div>
          <h1 className="text-2xl font-bold text-white">מעקב שירותים</h1>
        </div>
        <div className="text-white/30 text-sm">
          {activeBookings.length} שירותים פעילים כרגע
        </div>
      </div>

      {/* Active services board */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {activeBookings.map((booking, i) => {
          const emp = booking.assignedEmployee
            ? employees.find((e) => e.id === booking.assignedEmployee)
            : null;
          const timelineIdx = getTimelineIndex(booking.status);

          return (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-navy/80 border border-white/[0.06] rounded-xl p-5 hover:border-gold/20 transition-colors"
            >
              {/* Top */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-white/40 text-xs font-mono">{booking.id}</span>
                  <StatusBadge status={booking.status} size="md" />
                </div>
                <span className="text-white/30 text-[10px]">
                  {TIME_LABELS[booking.timeSlot]}
                </span>
              </div>

              {/* Customer + Location */}
              <div className="flex items-start gap-3 mb-4">
                <MapPin size={14} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <div className="text-white/80 text-sm font-medium">{booking.customerName}</div>
                  <div className="text-white/40 text-xs">
                    מגדל לאונרדו — דירה {booking.apartment}, קומה {booking.floor}
                  </div>
                  <div className="text-white/30 text-[10px] mt-0.5">{booking.packageName}</div>
                </div>
              </div>

              {/* Assigned worker */}
              {emp && (
                <div className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.03] mb-4">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold text-xs font-bold">
                    {emp.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="text-white/80 text-xs font-medium">{emp.name}</div>
                    <div className="text-white/30 text-[10px]">{emp.phone}</div>
                  </div>
                  <button className="p-1.5 rounded-lg bg-green-400/10 text-green-400 hover:bg-green-400/20 transition-colors">
                    <Phone size={12} />
                  </button>
                </div>
              )}

              {/* Timeline */}
              <div className="relative">
                <div className="flex items-center justify-between">
                  {TIMELINE_STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const isReached = idx <= timelineIdx;
                    const isCurrent = idx === timelineIdx;

                    return (
                      <div key={step.status} className="flex flex-col items-center relative z-10">
                        <motion.div
                          animate={isCurrent ? { scale: [1, 1.15, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`w-7 h-7 rounded-full flex items-center justify-center ${
                            isCurrent
                              ? "bg-gold/20 border-2 border-gold text-gold"
                              : isReached
                              ? "bg-green-400/10 border border-green-400/30 text-green-400"
                              : "bg-white/[0.04] border border-white/[0.08] text-white/20"
                          }`}
                        >
                          <Icon size={12} />
                        </motion.div>
                        <span className={`text-[8px] mt-1 ${isCurrent ? "text-gold" : isReached ? "text-white/50" : "text-white/20"}`}>
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
                {/* Connection line */}
                <div className="absolute top-3.5 left-5 right-5 h-[1px] bg-white/[0.06]" />
                <motion.div
                  className="absolute top-3.5 right-5 h-[2px] bg-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${(timelineIdx / 3) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  style={{ maxWidth: "calc(100% - 40px)" }}
                />
              </div>

              {/* Action button */}
              {booking.status === "in_progress" && (
                <button
                  onClick={() => updateBookingStatus(booking.id, "completed")}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-medium hover:bg-emerald-400/20 transition-colors"
                >
                  <CheckCircle2 size={14} />
                  סמן כהושלם
                </button>
              )}
              {booking.status === "assigned" && (
                <button
                  onClick={() => updateBookingStatus(booking.id, "in_progress")}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-green-400/10 border border-green-400/20 text-green-400 text-xs font-medium hover:bg-green-400/20 transition-colors"
                >
                  <Sparkles size={14} />
                  התחל שירות
                </button>
              )}
            </motion.div>
          );
        })}

        {activeBookings.length === 0 && (
          <div className="col-span-full text-center py-16">
            <Radio size={32} className="text-white/10 mx-auto mb-3" />
            <p className="text-white/30 text-sm">אין שירותים פעילים כרגע</p>
          </div>
        )}
      </div>

      {/* Today's completed */}
      <div className="bg-navy/80 border border-white/[0.06] rounded-xl p-5">
        <h3 className="text-white/60 text-sm font-medium mb-4 flex items-center gap-2">
          <CheckCircle2 size={14} className="text-emerald-400" />
          הושלמו היום ({todayBookings.filter((b) => b.status === "completed").length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {todayBookings
            .filter((b) => b.status === "completed")
            .map((booking) => {
              const emp = booking.assignedEmployee
                ? employees.find((e) => e.id === booking.assignedEmployee)
                : null;
              return (
                <div
                  key={booking.id}
                  className="p-3 rounded-lg bg-emerald-400/5 border border-emerald-400/10"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white/60 text-[10px] font-medium">{booking.customerName}</span>
                    <span className="text-emerald-400 text-[9px]">✓</span>
                  </div>
                  <div className="text-white/30 text-[9px]">
                    דירה {booking.apartment} • {booking.packageName.split("—")[0]}
                  </div>
                  {emp && (
                    <div className="text-white/20 text-[9px] mt-1">{emp.name}</div>
                  )}
                </div>
              );
            })}
          {todayBookings.filter((b) => b.status === "completed").length === 0 && (
            <p className="text-white/20 text-xs col-span-full">אין שירותים שהושלמו היום</p>
          )}
        </div>
      </div>
    </div>
  );
}
