"use client";

import { useBookingStore } from "@/lib/store";
import { MapPin, Sparkles, Calendar, CreditCard, Check } from "lucide-react";

const steps = [
  { id: 1, label: "מיקום", icon: MapPin },
  { id: 2, label: "שירות", icon: Sparkles },
  { id: 3, label: "זמן", icon: Calendar },
  { id: 4, label: "תשלום", icon: CreditCard },
];

export function BookingStepper() {
  const { step } = useBookingStore();

  return (
    <div className="flex items-center justify-between max-w-lg mx-auto">
      {steps.map((s, i) => {
        const Icon = s.icon;
        const isActive = step === s.id;
        const isCompleted = step > s.id;

        return (
          <div key={s.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center transition-all
                  ${isCompleted ? "bg-gold text-white" : ""}
                  ${isActive ? "bg-navy text-white ring-4 ring-gold/20" : ""}
                  ${!isActive && !isCompleted ? "bg-gray-200 text-gray-400" : ""}
                `}
              >
                {isCompleted ? <Check size={18} /> : <Icon size={18} />}
              </div>
              <span className={`text-[10px] mt-1 font-medium ${isActive ? "text-navy" : "text-gray-400"}`}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-8 sm:w-12 h-0.5 mx-1 ${isCompleted ? "bg-gold" : "bg-gray-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
