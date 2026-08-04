"use client";

import { motion, AnimatePresence } from "framer-motion";

interface ApartmentGridProps {
  floor: number;
  onSelect: (apartment: string) => void;
  selectedApartment: string | null;
}

// Generate apartments per floor (4-6 units)
function getApartmentsForFloor(floor: number) {
  const count = floor <= 5 ? 6 : floor <= 15 ? 5 : 4;
  return Array.from({ length: count }, (_, i) => ({
    id: `${floor}${String(i + 1).padStart(2, "0")}`,
    label: `${i + 1}`,
    rooms: Math.floor(Math.random() * 3) + 2,
  }));
}

export function ApartmentGrid({ floor, onSelect, selectedApartment }: ApartmentGridProps) {
  const apartments = getApartmentsForFloor(floor);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="absolute bottom-6 left-4 right-4 bg-navy/95 backdrop-blur-md rounded-2xl border border-gold/20 p-4 shadow-2xl"
      >
        <div className="text-center mb-3">
          <div className="text-gold text-xs font-semibold uppercase tracking-wider">קומה {floor}</div>
          <div className="text-white text-sm font-medium mt-0.5">בחרו דירה</div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {apartments.map((apt, i) => (
            <motion.button
              key={apt.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 400, damping: 20 }}
              onClick={() => onSelect(apt.id)}
              className={`relative p-3 rounded-xl text-center transition-all ${
                selectedApartment === apt.id
                  ? "bg-gold text-navy-dark ring-2 ring-gold/50"
                  : "bg-white/10 text-white hover:bg-gold/20 hover:border-gold/40 border border-white/10"
              }`}
            >
              <div className="text-lg font-bold">{apt.label}</div>
              <div className="text-[10px] opacity-60">{apt.rooms} חד׳</div>
              {selectedApartment === apt.id && (
                <motion.div
                  layoutId="apt-selected"
                  className="absolute inset-0 rounded-xl border-2 border-gold"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {selectedApartment && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-3 text-center"
          >
            <div className="text-xs text-white/50">
              קומה {floor} • דירה {selectedApartment}
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
