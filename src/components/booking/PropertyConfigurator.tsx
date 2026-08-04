"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Home, Layers, Bath, Square, SunMedium, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useBookingStore } from "@/lib/store";

interface PropertyConfiguratorProps {
  address: string;
  coords: { lat: number; lng: number };
  onConfirm: () => void;
}

export function PropertyConfigurator({ address, coords, onConfirm }: PropertyConfiguratorProps) {
  const { setProperty } = useBookingStore();
  const [rooms, setRooms] = useState<number>(3);
  const [bathrooms, setBathrooms] = useState<number>(1);
  const [size, setSize] = useState<string>("medium");
  const [floor, setFloor] = useState<string>("");
  const [apartment, setApartment] = useState<string>("");
  const [balcony, setBalcony] = useState(false);
  const [notes, setNotes] = useState("");

  const handleConfirm = () => {
    setProperty({
      address,
      coordinates: coords,
      rooms,
      bathrooms,
      size,
      floor: floor || undefined,
      apartment: apartment || undefined,
      balcony,
      notes: notes || undefined,
    });
    onConfirm();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      {/* Selected address */}
      <div className="bg-navy/80 border border-gold/20 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 bg-gold rounded-full" />
          <span className="text-gold text-xs font-semibold">כתובת נבחרה</span>
        </div>
        <div className="text-white/80 text-sm font-medium">{address}</div>
        <div className="text-white/30 text-[10px] mt-0.5" dir="ltr">
          {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
        </div>
      </div>

      {/* Property details form */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
        <h3 className="font-bold text-navy text-sm flex items-center gap-2">
          <Home size={16} className="text-gold" />
          פרטי הנכס
        </h3>

        {/* Rooms */}
        <div>
          <label className="block text-sm font-medium text-navy/70 mb-2">
            <Layers size={14} className="inline ml-1 text-gold" />
            חדרים
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button
                key={n}
                onClick={() => setRooms(n)}
                className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
                  rooms === n
                    ? "bg-navy text-white"
                    : "bg-gray-100 text-navy/60 hover:bg-gold/10 hover:text-gold"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Bathrooms */}
        <div>
          <label className="block text-sm font-medium text-navy/70 mb-2">
            <Bath size={14} className="inline ml-1 text-gold" />
            חדרי רחצה
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => setBathrooms(n)}
                className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
                  bathrooms === n
                    ? "bg-navy text-white"
                    : "bg-gray-100 text-navy/60 hover:bg-gold/10 hover:text-gold"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div>
          <label className="block text-sm font-medium text-navy/70 mb-2">
            <Square size={14} className="inline ml-1 text-gold" />
            גודל משוער
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[
              { id: "small", label: "עד 60 מ\"ר" },
              { id: "medium", label: "60-100" },
              { id: "large", label: "100-150" },
              { id: "xlarge", label: "150+" },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setSize(s.id)}
                className={`px-2 py-2 rounded-lg text-[11px] font-medium transition-all ${
                  size === s.id
                    ? "bg-navy text-white"
                    : "bg-gray-100 text-navy/60 hover:bg-gold/10 hover:text-gold"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Floor + Apartment */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">קומה</label>
            <input
              type="text"
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              placeholder="מספר"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-navy text-sm focus:border-gold focus:ring-2 focus:ring-gold/10 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-navy/70 mb-1">דירה</label>
            <input
              type="text"
              value={apartment}
              onChange={(e) => setApartment(e.target.value)}
              placeholder="מספר"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-navy text-sm focus:border-gold focus:ring-2 focus:ring-gold/10 outline-none"
            />
          </div>
        </div>

        {/* Balcony */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={balcony}
            onChange={(e) => setBalcony(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 text-gold focus:ring-gold"
          />
          <SunMedium size={14} className="text-gold" />
          <span className="text-sm text-navy/70">יש מרפסת</span>
        </label>

        {/* Notes */}
        <div>
          <label className="block text-xs font-medium text-navy/70 mb-1">הערות (אופציונלי)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="הוראות גישה, חיות מחמד, הגבלות..."
            rows={2}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-navy text-sm focus:border-gold focus:ring-2 focus:ring-gold/10 outline-none resize-none"
          />
        </div>
      </div>

      {/* Confirm button */}
      <Button variant="gold" size="lg" className="w-full" onClick={handleConfirm} icon={<Check size={18} />}>
        אישור — המשך לבחירת שירות
      </Button>
    </motion.div>
  );
}
