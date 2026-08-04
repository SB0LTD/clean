"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useBookingStore } from "@/lib/store";

const timeSlots = [
  { id: "morning-early", label: "08:00–10:00", period: "בוקר מוקדם", startHour: 8 },
  { id: "morning", label: "10:00–12:00", period: "בוקר", startHour: 10 },
  { id: "noon", label: "12:00–14:00", period: "צהריים", startHour: 12 },
  { id: "afternoon", label: "14:00–16:00", period: "אחר הצהריים", startHour: 14 },
  { id: "evening", label: "16:00–18:00", period: "ערב", startHour: 16 },
];

function getNextDays(count: number) {
  const days = [];
  const now = new Date();
  const currentHour = now.getHours();

  // If all time slots for today have passed, start from tomorrow
  const lastSlotHour = 16; // latest slot starts at 16:00
  const startOffset = currentHour >= lastSlotHour ? 1 : 0;

  for (let i = startOffset; i < count + startOffset; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    days.push({
      date: d.toISOString().split("T")[0],
      dayName: d.toLocaleDateString("he-IL", { weekday: "short" }),
      dayNum: d.getDate(),
      month: d.toLocaleDateString("he-IL", { month: "short" }),
      isToday: i === 0,
      isTomorrow: i === 1 || (startOffset === 1 && i === 1),
    });
  }
  return days;
}

function getAvailableSlots(selectedDate: string) {
  const now = new Date();
  const today = now.toISOString().split("T")[0];

  // If selected date is today, filter out slots that have already passed
  if (selectedDate === today) {
    const currentHour = now.getHours();
    // Need at least 1 hour buffer for booking
    return timeSlots.filter((slot) => slot.startHour > currentHour + 1);
  }

  // Future dates — all slots available
  return timeSlots;
}

export function ScheduleStep() {
  const { date, timeSlot, setSchedule, setStep } = useBookingStore();
  const [selectedDate, setSelectedDate] = useState(date || "");
  const [selectedSlot, setSelectedSlot] = useState(timeSlot || "");

  const days = useMemo(() => getNextDays(14), []);
  const availableSlots = useMemo(() => getAvailableSlots(selectedDate), [selectedDate]);

  // Reset slot if it's no longer available for the selected date
  const handleDateSelect = (dateStr: string) => {
    setSelectedDate(dateStr);
    const slots = getAvailableSlots(dateStr);
    if (!slots.find((s) => s.id === selectedSlot)) {
      setSelectedSlot("");
    }
  };

  const handleNext = () => {
    if (selectedDate && selectedSlot) {
      // Final validation — ensure date is not in the past
      const selected = new Date(selectedDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selected < today) {
        return; // Silently prevent — shouldn't happen with UI controls
      }

      setSchedule(selectedDate, selectedSlot);
      setStep(4);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-navy mb-2 text-center">מתי נוח לכם?</h2>
      <p className="text-navy/50 text-center mb-8">בחרו תאריך וחלון זמן מועדף</p>

      {/* Quick options */}
      <div className="flex gap-3 mb-8 justify-center">
        {days[0]?.isToday && (
          <button
            onClick={() => handleDateSelect(days[0].date)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedDate === days[0].date
                ? "bg-gold text-navy-dark"
                : "bg-white text-navy border border-gray-200 hover:border-gold/40"
            }`}
          >
            <Zap size={14} />
            היום
          </button>
        )}
        <button
          onClick={() => handleDateSelect(days[days[0]?.isToday ? 1 : 0]?.date || "")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            selectedDate === (days[days[0]?.isToday ? 1 : 0]?.date || "")
              ? "bg-gold text-navy-dark"
              : "bg-white text-navy border border-gray-200 hover:border-gold/40"
          }`}
        >
          <Calendar size={14} />
          {days[0]?.isToday ? "מחר" : "היום"}
        </button>
      </div>

      {/* Date selector */}
      <div className="mb-8">
        <h3 className="font-semibold text-navy mb-3 flex items-center gap-2">
          <Calendar size={18} className="text-gold" />
          בחרו תאריך
        </h3>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {days.map((day) => (
            <button
              key={day.date}
              onClick={() => handleDateSelect(day.date)}
              className={`flex-shrink-0 w-16 p-3 rounded-xl text-center transition-all ${
                selectedDate === day.date
                  ? "bg-navy text-white"
                  : "bg-white text-navy border border-gray-200 hover:border-gold/40"
              }`}
            >
              <div className="text-xs opacity-70">{day.dayName}</div>
              <div className="text-lg font-bold">{day.dayNum}</div>
              <div className="text-[10px] opacity-60">{day.month}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Time slots */}
      <div className="mb-8">
        <h3 className="font-semibold text-navy mb-3 flex items-center gap-2">
          <Clock size={18} className="text-gold" />
          בחרו חלון זמן
        </h3>
        {availableSlots.length === 0 ? (
          <p className="text-navy/40 text-sm text-center py-4">
            אין חלונות זמינים לתאריך זה. בחרו תאריך אחר.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {availableSlots.map((slot) => (
              <button
                key={slot.id}
                onClick={() => setSelectedSlot(slot.id)}
                className={`p-3 rounded-xl text-center transition-all ${
                  selectedSlot === slot.id
                    ? "bg-navy text-white"
                    : "bg-white text-navy border border-gray-200 hover:border-gold/40"
                }`}
              >
                <div className="font-bold text-sm">{slot.label}</div>
                <div className="text-xs opacity-60 mt-0.5">{slot.period}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setStep(2)}>
          חזרה
        </Button>
        <Button
          variant="gold"
          size="lg"
          onClick={handleNext}
          disabled={!selectedDate || !selectedSlot}
        >
          המשך לתשלום
        </Button>
      </div>
    </motion.div>
  );
}
