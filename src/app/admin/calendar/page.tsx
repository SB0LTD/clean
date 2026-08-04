"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, Zap, User, Clock, MapPin } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { StatusBadge } from "@/components/admin/StatusBadge";

const TIME_LABELS: Record<string, string> = {
  "morning-early": "08:00",
  morning: "10:00",
  noon: "12:00",
  afternoon: "14:00",
  evening: "16:00",
};

const SLOT_ORDER = ["morning-early", "morning", "noon", "afternoon", "evening"];

function getWeekDays(startDate: Date) {
  const days = [];
  const start = new Date(startDate);
  // Set to Sunday
  start.setDate(start.getDate() - start.getDay());
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push({
      date: d.toISOString().split("T")[0],
      dayName: d.toLocaleDateString("he-IL", { weekday: "short" }),
      dayNum: d.getDate(),
      month: d.toLocaleDateString("he-IL", { month: "short" }),
      isToday: d.toISOString().split("T")[0] === new Date().toISOString().split("T")[0],
    });
  }
  return days;
}

export default function CalendarPage() {
  const { bookings, employees, assignEmployee, autoDispatch } = useAdminStore();
  const [weekOffset, setWeekOffset] = useState(0);
  const [dragOverCell, setDragOverCell] = useState<string | null>(null);

  const currentWeekStart = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + weekOffset * 7);
    return d;
  }, [weekOffset]);

  const weekDays = useMemo(() => getWeekDays(currentWeekStart), [currentWeekStart]);

  // Group bookings by date + timeSlot
  const calendarData = useMemo(() => {
    const map: Record<string, typeof bookings> = {};
    for (const day of weekDays) {
      for (const slot of SLOT_ORDER) {
        const key = `${day.date}_${slot}`;
        map[key] = bookings.filter((b) => b.date === day.date && b.timeSlot === slot);
      }
    }
    return map;
  }, [weekDays, bookings]);

  const pendingBookings = bookings.filter((b) => b.status === "pending");

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-white">יומן ושיבוץ</h1>
          <p className="text-white/40 text-sm mt-0.5">תצוגה שבועית — גררו הזמנות לשיבוץ</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setWeekOffset((w) => w - 1)}
            className="p-2 rounded-lg border border-white/[0.08] text-white/50 hover:text-gold hover:border-gold/30 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
          <button
            onClick={() => setWeekOffset(0)}
            className="px-3 py-1.5 rounded-lg border border-white/[0.08] text-white/50 text-xs hover:text-gold hover:border-gold/30 transition-colors"
          >
            היום
          </button>
          <button
            onClick={() => setWeekOffset((w) => w + 1)}
            className="p-2 rounded-lg border border-white/[0.08] text-white/50 hover:text-gold hover:border-gold/30 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-white/60 text-sm mr-3">
            {weekDays[0]?.dayNum} {weekDays[0]?.month} — {weekDays[6]?.dayNum} {weekDays[6]?.month}
          </span>
        </div>
      </div>

      <div className="flex gap-4 flex-1 min-h-0">
        {/* Calendar grid */}
        <div className="flex-1 overflow-auto rounded-xl border border-white/[0.06] bg-navy/50">
          <table className="w-full border-collapse min-w-[700px]">
            <thead className="sticky top-0 z-10 bg-navy/95 backdrop-blur-sm">
              <tr>
                <th className="p-2 text-white/30 text-[10px] font-medium w-14 border-b border-white/[0.06]">שעה</th>
                {weekDays.map((day) => (
                  <th
                    key={day.date}
                    className={`p-2 text-center border-b border-white/[0.06] ${day.isToday ? "bg-gold/5" : ""}`}
                  >
                    <div className="text-white/40 text-[10px]">{day.dayName}</div>
                    <div className={`text-sm font-bold ${day.isToday ? "text-gold" : "text-white/70"}`}>
                      {day.dayNum}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SLOT_ORDER.map((slot) => (
                <tr key={slot} className="border-b border-white/[0.03]">
                  <td className="p-2 text-white/30 text-[10px] font-mono text-center align-top border-l border-white/[0.04]">
                    {TIME_LABELS[slot]}
                  </td>
                  {weekDays.map((day) => {
                    const cellKey = `${day.date}_${slot}`;
                    const cellBookings = calendarData[cellKey] || [];
                    const isDragOver = dragOverCell === cellKey;

                    return (
                      <td
                        key={cellKey}
                        className={`p-1 align-top min-h-[60px] h-16 border-l border-white/[0.04] transition-colors ${
                          day.isToday ? "bg-gold/[0.02]" : ""
                        } ${isDragOver ? "bg-gold/10" : ""}`}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOverCell(cellKey);
                        }}
                        onDragLeave={() => setDragOverCell(null)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragOverCell(null);
                          // Handle drop logic via data transfer
                          const bookingId = e.dataTransfer.getData("bookingId");
                          if (bookingId) {
                            autoDispatch(bookingId);
                          }
                        }}
                      >
                        {cellBookings.map((booking) => {
                          const emp = booking.assignedEmployee
                            ? employees.find((e) => e.id === booking.assignedEmployee)
                            : null;
                          return (
                            <motion.div
                              key={booking.id}
                              initial={{ scale: 0.9, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className={`mb-1 px-1.5 py-1 rounded text-[9px] leading-tight cursor-pointer transition-colors ${
                                booking.status === "pending"
                                  ? "bg-amber-400/10 border border-amber-400/20 text-amber-300"
                                  : booking.status === "in_progress"
                                  ? "bg-green-400/10 border border-green-400/20 text-green-300"
                                  : booking.status === "completed"
                                  ? "bg-emerald-400/10 border border-emerald-400/20 text-emerald-300"
                                  : "bg-blue-400/10 border border-blue-400/20 text-blue-300"
                              }`}
                              title={`${booking.customerName} — ${booking.packageName}`}
                            >
                              <div className="font-medium truncate">{booking.customerName.split(" ")[0]}</div>
                              {emp && <div className="text-[8px] opacity-60 truncate">{emp.name.split(" ")[0]}</div>}
                            </motion.div>
                          );
                        })}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Unassigned sidebar */}
        <div className="w-64 shrink-0 bg-navy/80 border border-white/[0.06] rounded-xl overflow-y-auto">
          <div className="p-3 border-b border-white/[0.06] sticky top-0 bg-navy/90 backdrop-blur-sm">
            <h3 className="text-white/60 text-xs font-medium flex items-center gap-2">
              <Clock size={12} className="text-amber-400" />
              ממתינים לשיבוץ ({pendingBookings.length})
            </h3>
          </div>
          <div className="p-2 space-y-2">
            {pendingBookings.map((booking) => (
              <motion.div
                key={booking.id}
                draggable
                onDragStart={(e: any) => {
                  e.dataTransfer?.setData("bookingId", booking.id);
                }}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.02 }}
                className="p-2.5 rounded-lg bg-amber-400/5 border border-amber-400/10 cursor-grab active:cursor-grabbing hover:border-amber-400/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white/70 text-[10px] font-medium">{booking.customerName}</span>
                  <span className="text-white/30 text-[9px] font-mono">{booking.id}</span>
                </div>
                <div className="flex items-center gap-2 text-white/40 text-[9px]">
                  <MapPin size={9} />
                  <span>דירה {booking.apartment}</span>
                  <span>•</span>
                  <span>{booking.packageName.split("—")[0]}</span>
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-white/30 text-[9px]">
                    {new Date(booking.date).toLocaleDateString("he-IL", { day: "numeric", month: "short" })} • {TIME_LABELS[booking.timeSlot]}
                  </span>
                  <button
                    onClick={() => autoDispatch(booking.id)}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-gold/10 text-gold text-[9px] font-medium hover:bg-gold/20 transition-colors"
                  >
                    <Zap size={8} />
                    שבץ
                  </button>
                </div>
              </motion.div>
            ))}
            {pendingBookings.length === 0 && (
              <div className="text-center py-6">
                <div className="text-white/20 text-xs">אין הזמנות ממתינות</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
