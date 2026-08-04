"use client";

import { motion } from "framer-motion";
import type { BookingStatus, EmployeeStatus } from "@/lib/mock-data";

const bookingStatusConfig: Record<BookingStatus, { label: string; color: string; bg: string; pulse?: boolean }> = {
  pending: { label: "ממתין", color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/20" },
  assigned: { label: "הוקצה", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
  in_progress: { label: "בביצוע", color: "text-green-400", bg: "bg-green-400/10 border-green-400/20", pulse: true },
  completed: { label: "הושלם", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20" },
  cancelled: { label: "בוטל", color: "text-red-400", bg: "bg-red-400/10 border-red-400/20" },
};

const employeeStatusConfig: Record<EmployeeStatus, { label: string; color: string; bg: string; pulse?: boolean }> = {
  available: { label: "זמין", color: "text-green-400", bg: "bg-green-400/10 border-green-400/20" },
  on_job: { label: "בעבודה", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20", pulse: true },
  off_duty: { label: "לא בשירות", color: "text-gray-400", bg: "bg-gray-400/10 border-gray-400/20" },
  on_leave: { label: "חופשה", color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/20" },
};

interface StatusBadgeProps {
  status: BookingStatus | EmployeeStatus;
  type?: "booking" | "employee";
  size?: "sm" | "md";
}

export function StatusBadge({ status, type = "booking", size = "sm" }: StatusBadgeProps) {
  const config = type === "booking"
    ? bookingStatusConfig[status as BookingStatus]
    : employeeStatusConfig[status as EmployeeStatus];

  if (!config) return null;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-semibold ${config.bg} ${config.color} ${size === "md" ? "px-3 py-1 text-xs" : ""}`}>
      {config.pulse && (
        <motion.span
          animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={`w-1.5 h-1.5 rounded-full bg-current`}
        />
      )}
      {config.label}
    </span>
  );
}
