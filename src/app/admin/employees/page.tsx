"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Star,
  Clock,
  CheckCircle2,
  Phone,
  Mail,
  Plus,
  X,
  Briefcase,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { StatusBadge } from "@/components/admin/StatusBadge";
import type { EmployeeStatus, Skill } from "@/lib/mock-data";

const SKILL_LABELS: Record<Skill, string> = {
  cleaning: "ניקיון",
  windows: "חלונות",
  disinfection: "חיטוי",
  painting: "צבע",
  floors: "רצפות",
  laundry: "כביסה",
  repairs: "תיקונים",
};

const SKILL_COLORS: Record<Skill, string> = {
  cleaning: "bg-blue-400/10 text-blue-400 border-blue-400/20",
  windows: "bg-sky-400/10 text-sky-400 border-sky-400/20",
  disinfection: "bg-green-400/10 text-green-400 border-green-400/20",
  painting: "bg-violet-400/10 text-violet-400 border-violet-400/20",
  floors: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  laundry: "bg-teal-400/10 text-teal-400 border-teal-400/20",
  repairs: "bg-orange-400/10 text-orange-400 border-orange-400/20",
};

export default function EmployeesPage() {
  const { employees, bookings, updateEmployeeStatus, removeEmployee } = useAdminStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const selected = employees.find((e) => e.id === selectedId);
  const selectedJobs = selected
    ? bookings.filter((b) => b.assignedEmployee === selected.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">עובדים</h1>
          <p className="text-white/40 text-sm mt-0.5">{employees.length} עובדים רשומים</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/20 rounded-lg text-gold text-sm font-medium hover:bg-gold/20 transition-colors"
        >
          <Plus size={16} />
          הוסף עובד
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "זמינים", count: employees.filter((e) => e.status === "available").length, color: "text-green-400" },
          { label: "בעבודה", count: employees.filter((e) => e.status === "on_job").length, color: "text-blue-400" },
          { label: "לא בשירות", count: employees.filter((e) => e.status === "off_duty").length, color: "text-gray-400" },
          { label: "חופשה", count: employees.filter((e) => e.status === "on_leave").length, color: "text-orange-400" },
        ].map((stat, i) => (
          <div key={i} className="bg-navy/80 border border-white/[0.06] rounded-xl p-3 text-center">
            <div className={`text-xl font-bold ${stat.color}`}>{stat.count}</div>
            <div className="text-white/40 text-[10px]">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Employee grid + detail */}
      <div className="flex gap-4">
        {/* Cards grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 content-start">
          {employees.map((emp, i) => (
            <motion.div
              key={emp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedId(emp.id)}
              className={`bg-navy/80 border rounded-xl p-4 cursor-pointer transition-all hover:border-gold/20 ${
                selectedId === emp.id ? "border-gold/40 ring-1 ring-gold/20" : "border-white/[0.06]"
              }`}
            >
              {/* Top row */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-sm">
                    {emp.avatar}
                  </div>
                  <div>
                    <div className="text-white/90 text-sm font-medium">{emp.name}</div>
                    <div className="text-white/30 text-[10px]">{emp.id}</div>
                  </div>
                </div>
                <StatusBadge status={emp.status} type="employee" />
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 mb-3">
                {emp.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-medium border ${SKILL_COLORS[skill]}`}
                  >
                    {SKILL_LABELS[skill]}
                  </span>
                ))}
                {emp.skills.length > 4 && (
                  <span className="text-white/20 text-[9px]">+{emp.skills.length - 4}</span>
                )}
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.04]">
                <div className="text-center">
                  <div className="text-white/70 text-xs font-medium flex items-center justify-center gap-0.5">
                    <Star size={10} className="text-gold" />
                    {emp.rating}
                  </div>
                  <div className="text-white/25 text-[9px]">דירוג</div>
                </div>
                <div className="text-center">
                  <div className="text-white/70 text-xs font-medium">{emp.jobsCompleted}</div>
                  <div className="text-white/25 text-[9px]">עבודות</div>
                </div>
                <div className="text-center">
                  <div className="text-white/70 text-xs font-medium">{emp.onTimeRate}%</div>
                  <div className="text-white/25 text-[9px]">בזמן</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detail panel */}
        <AnimatePresence>
          {selected && (
            <motion.aside
              initial={{ opacity: 0, x: -20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 320 }}
              exit={{ opacity: 0, x: -20, width: 0 }}
              className="shrink-0 bg-navy/80 border border-white/[0.06] rounded-xl overflow-y-auto"
            >
              <div className="p-5">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold">
                      {selected.avatar}
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">{selected.name}</div>
                      <StatusBadge status={selected.status} type="employee" size="md" />
                    </div>
                  </div>
                  <button onClick={() => setSelectedId(null)} className="text-white/30 hover:text-white/60">
                    <X size={16} />
                  </button>
                </div>

                {/* Contact */}
                <div className="space-y-2 mb-5">
                  <div className="flex items-center gap-2 text-white/50 text-xs">
                    <Phone size={12} className="text-gold" />
                    <span dir="ltr">{selected.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/50 text-xs">
                    <Mail size={12} className="text-gold" />
                    <span dir="ltr">{selected.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/50 text-xs">
                    <Briefcase size={12} className="text-gold" />
                    <span>עובד מ-{new Date(selected.hireDate).toLocaleDateString("he-IL", { month: "long", year: "numeric" })}</span>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-5">
                  <h4 className="text-white/50 text-xs font-medium mb-2">מיומנויות</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-2 py-1 rounded-lg text-[10px] font-medium border ${SKILL_COLORS[skill]}`}
                      >
                        {SKILL_LABELS[skill]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Performance */}
                <div className="mb-5">
                  <h4 className="text-white/50 text-xs font-medium mb-3">ביצועים</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white/40 text-xs">דירוג</span>
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-gold" />
                        <span className="text-white/80 text-sm font-bold">{selected.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/40 text-xs">עבודות שהושלמו</span>
                      <span className="text-white/80 text-sm font-bold">{selected.jobsCompleted}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/40 text-xs">אחוז הגעה בזמן</span>
                      <span className="text-white/80 text-sm font-bold">{selected.onTimeRate}%</span>
                    </div>
                    {/* Progress bar */}
                    <div>
                      <div className="flex justify-between text-[10px] text-white/30 mb-1">
                        <span>ביצועים כלליים</span>
                        <span>{Math.round((selected.rating / 5) * 100)}%</span>
                      </div>
                      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(selected.rating / 5) * 100}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-gold rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent jobs */}
                <div className="mb-5">
                  <h4 className="text-white/50 text-xs font-medium mb-2">עבודות אחרונות</h4>
                  {selectedJobs.length > 0 ? (
                    <div className="space-y-1.5">
                      {selectedJobs.slice(0, 5).map((job) => (
                        <div key={job.id} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02]">
                          <div>
                            <div className="text-white/60 text-[10px]">{job.packageName.split("—")[0]}</div>
                            <div className="text-white/30 text-[9px]">דירה {job.apartment}</div>
                          </div>
                          <StatusBadge status={job.status} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-white/20 text-xs">אין עבודות מוקצות</p>
                  )}
                </div>

                {/* Status actions */}
                <div className="border-t border-white/[0.06] pt-4">
                  <h4 className="text-white/50 text-xs font-medium mb-2">שנה סטטוס</h4>
                  <div className="flex flex-wrap gap-2">
                    {(["available", "off_duty", "on_leave"] as EmployeeStatus[]).map((status) => (
                      <button
                        key={status}
                        onClick={() => updateEmployeeStatus(selected.id, status)}
                        disabled={selected.status === status}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-medium border transition-colors disabled:opacity-30 ${
                          status === "available" ? "bg-green-400/10 border-green-400/20 text-green-400 hover:bg-green-400/20" :
                          status === "off_duty" ? "bg-gray-400/10 border-gray-400/20 text-gray-400 hover:bg-gray-400/20" :
                          "bg-orange-400/10 border-orange-400/20 text-orange-400 hover:bg-orange-400/20"
                        }`}
                      >
                        {status === "available" ? "זמין" : status === "off_duty" ? "לא בשירות" : "חופשה"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
