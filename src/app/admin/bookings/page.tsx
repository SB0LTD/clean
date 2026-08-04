"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  MapPin,
  Calendar,
  Clock,
  User,
  CreditCard,
  ChevronLeft,
  Zap,
  X,
  Check,
  AlertCircle,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { StatusBadge } from "@/components/admin/StatusBadge";
import type { BookingStatus } from "@/lib/mock-data";

const STATUS_FILTERS: { id: BookingStatus | "all"; label: string }[] = [
  { id: "all", label: "הכל" },
  { id: "pending", label: "ממתין" },
  { id: "assigned", label: "הוקצה" },
  { id: "in_progress", label: "בביצוע" },
  { id: "completed", label: "הושלם" },
  { id: "cancelled", label: "בוטל" },
];

const TIME_LABELS: Record<string, string> = {
  "morning-early": "08:00–10:00",
  morning: "10:00–12:00",
  noon: "12:00–14:00",
  afternoon: "14:00–16:00",
  evening: "16:00–18:00",
};

export default function BookingsPage() {
  const {
    bookings,
    employees,
    bookingFilter,
    setBookingFilter,
    selectedBooking,
    selectBooking,
    assignEmployee,
    updateBookingStatus,
    autoDispatch,
    addBookingNote,
  } = useAdminStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [noteInput, setNoteInput] = useState("");

  // Filter bookings
  const filtered = bookings.filter((b) => {
    if (bookingFilter !== "all" && b.status !== bookingFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        b.customerName.toLowerCase().includes(q) ||
        b.id.includes(q) ||
        b.apartment.includes(q)
      );
    }
    return true;
  });

  const selected = bookings.find((b) => b.id === selectedBooking);
  const assignedEmp = selected?.assignedEmployee
    ? employees.find((e) => e.id === selected.assignedEmployee)
    : null;
  const availableEmployees = employees.filter((e) => e.status === "available");

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)]">
      {/* Main list */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-white">הזמנות</h1>
          <span className="text-white/30 text-sm">{filtered.length} תוצאות</span>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש לפי שם, מזהה או דירה..."
              className="w-full pr-9 pl-3 py-2 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white/80 text-sm placeholder:text-white/30 focus:border-gold/30 outline-none"
            />
          </div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setBookingFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  bookingFilter === f.id
                    ? "bg-gold/10 text-gold border border-gold/30"
                    : "text-white/40 border border-white/[0.06] hover:text-white/60"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto rounded-xl border border-white/[0.06] bg-navy/50">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-navy/90 backdrop-blur-sm border-b border-white/[0.06]">
              <tr className="text-white/40 text-xs">
                <th className="text-right p-3 font-medium">מזהה</th>
                <th className="text-right p-3 font-medium">לקוח</th>
                <th className="text-right p-3 font-medium">חבילה</th>
                <th className="text-right p-3 font-medium">תאריך</th>
                <th className="text-right p-3 font-medium">סטטוס</th>
                <th className="text-right p-3 font-medium">סכום</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((booking, i) => (
                <motion.tr
                  key={booking.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  onClick={() => selectBooking(booking.id)}
                  className={`border-b border-white/[0.03] cursor-pointer transition-colors ${
                    selectedBooking === booking.id
                      ? "bg-gold/5"
                      : "hover:bg-white/[0.02]"
                  }`}
                >
                  <td className="p-3 text-white/50 font-mono text-xs">{booking.id}</td>
                  <td className="p-3">
                    <div className="text-white/80 text-xs font-medium">{booking.customerName}</div>
                    <div className="text-white/30 text-[10px]">דירה {booking.apartment}</div>
                  </td>
                  <td className="p-3 text-white/60 text-xs">{booking.packageName.split("—")[0]}</td>
                  <td className="p-3 text-white/50 text-xs">
                    {new Date(booking.date).toLocaleDateString("he-IL", { day: "numeric", month: "short" })}
                  </td>
                  <td className="p-3">
                    <StatusBadge status={booking.status} />
                  </td>
                  <td className="p-3 text-white/70 text-xs font-medium">₪{booking.total}</td>
                  <td className="p-3">
                    <ChevronLeft size={14} className="text-white/20" />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <motion.aside
            initial={{ opacity: 0, x: -20, width: 0 }}
            animate={{ opacity: 1, x: 0, width: 380 }}
            exit={{ opacity: 0, x: -20, width: 0 }}
            className="shrink-0 overflow-y-auto bg-navy/80 border border-white/[0.06] rounded-xl"
          >
            <div className="p-5">
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="text-white font-bold">{selected.id}</div>
                  <StatusBadge status={selected.status} size="md" />
                </div>
                <button onClick={() => selectBooking(null)} className="text-white/30 hover:text-white/60">
                  <X size={18} />
                </button>
              </div>

              {/* Customer */}
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <User size={14} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white/80 text-sm font-medium">{selected.customerName}</div>
                    <div className="text-white/40 text-xs">{selected.customerPhone}</div>
                    <div className="text-white/30 text-xs">{selected.customerEmail}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={14} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white/80 text-sm">מגדל לאונרדו — דירה {selected.apartment}</div>
                    <div className="text-white/40 text-xs">קומה {selected.floor} • {selected.rooms} חדרים</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar size={14} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white/80 text-sm">
                      {new Date(selected.date).toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" })}
                    </div>
                    <div className="text-white/40 text-xs">{TIME_LABELS[selected.timeSlot] || selected.timeSlot}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CreditCard size={14} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white/80 text-sm font-medium">₪{selected.total}</div>
                    <div className="text-white/40 text-xs">
                      {selected.packageName}
                      {selected.additions.length > 0 && ` + ${selected.additions.join(", ")}`}
                    </div>
                    {selected.couponCode && (
                      <div className="text-gold text-xs mt-0.5">קופון: {selected.couponCode} ({selected.discount}%)</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Assignment */}
              <div className="border-t border-white/[0.06] pt-4 mb-4">
                <h4 className="text-white/50 text-xs font-medium mb-3">שיבוץ עובד</h4>
                {assignedEmp ? (
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-400/5 border border-blue-400/10">
                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold text-xs font-bold">
                      {assignedEmp.avatar}
                    </div>
                    <div>
                      <div className="text-white/80 text-sm font-medium">{assignedEmp.name}</div>
                      <div className="text-white/40 text-[10px]">{assignedEmp.phone}</div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      onClick={() => autoDispatch(selected.id)}
                      className="w-full flex items-center justify-center gap-2 p-2.5 rounded-lg bg-gold/10 border border-gold/20 text-gold text-xs font-medium hover:bg-gold/20 transition-colors"
                    >
                      <Zap size={14} />
                      שיבוץ אוטומטי
                    </button>
                    {availableEmployees.length > 0 && (
                      <div className="space-y-1">
                        <div className="text-white/30 text-[10px]">או בחר ידנית:</div>
                        {availableEmployees.slice(0, 4).map((emp) => (
                          <button
                            key={emp.id}
                            onClick={() => assignEmployee(selected.id, emp.id)}
                            className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-white/[0.04] transition-colors text-right"
                          >
                            <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold text-[9px] font-bold">
                              {emp.avatar}
                            </div>
                            <span className="text-white/60 text-xs">{emp.name}</span>
                            <span className="text-white/20 text-[10px] mr-auto">⭐ {emp.rating}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Status actions */}
              {selected.status !== "completed" && selected.status !== "cancelled" && (
                <div className="border-t border-white/[0.06] pt-4 mb-4">
                  <h4 className="text-white/50 text-xs font-medium mb-3">עדכון סטטוס</h4>
                  <div className="flex gap-2 flex-wrap">
                    {selected.status === "pending" && selected.assignedEmployee && (
                      <button
                        onClick={() => updateBookingStatus(selected.id, "assigned")}
                        className="px-3 py-1.5 rounded-lg bg-blue-400/10 border border-blue-400/20 text-blue-400 text-xs font-medium hover:bg-blue-400/20 transition-colors"
                      >
                        סמן כהוקצה
                      </button>
                    )}
                    {(selected.status === "assigned" || selected.status === "pending") && (
                      <button
                        onClick={() => updateBookingStatus(selected.id, "in_progress")}
                        className="px-3 py-1.5 rounded-lg bg-green-400/10 border border-green-400/20 text-green-400 text-xs font-medium hover:bg-green-400/20 transition-colors"
                      >
                        התחל שירות
                      </button>
                    )}
                    {selected.status === "in_progress" && (
                      <button
                        onClick={() => updateBookingStatus(selected.id, "completed")}
                        className="px-3 py-1.5 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-medium hover:bg-emerald-400/20 transition-colors flex items-center gap-1"
                      >
                        <Check size={12} />
                        סמן כהושלם
                      </button>
                    )}
                    <button
                      onClick={() => updateBookingStatus(selected.id, "cancelled")}
                      className="px-3 py-1.5 rounded-lg bg-red-400/10 border border-red-400/20 text-red-400 text-xs font-medium hover:bg-red-400/20 transition-colors"
                    >
                      בטל
                    </button>
                  </div>
                </div>
              )}

              {/* Notes */}
              <div className="border-t border-white/[0.06] pt-4">
                <h4 className="text-white/50 text-xs font-medium mb-2">הערות</h4>
                {selected.notes && (
                  <p className="text-white/40 text-xs mb-2 whitespace-pre-wrap">{selected.notes}</p>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && noteInput.trim()) {
                        addBookingNote(selected.id, noteInput.trim());
                        setNoteInput("");
                      }
                    }}
                    placeholder="הוסף הערה..."
                    className="flex-1 px-3 py-1.5 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white/70 text-xs placeholder:text-white/20 outline-none focus:border-gold/30"
                  />
                  <button
                    onClick={() => {
                      if (noteInput.trim()) {
                        addBookingNote(selected.id, noteInput.trim());
                        setNoteInput("");
                      }
                    }}
                    className="px-3 py-1.5 bg-white/[0.06] border border-white/[0.08] rounded-lg text-white/50 text-xs hover:text-gold hover:border-gold/30 transition-colors"
                  >
                    שלח
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
