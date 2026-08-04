"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Building, ChevronRight, RotateCcw, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useBookingStore } from "@/lib/store";
import dynamic from "next/dynamic";

// Dynamic imports — heavy 3D/map components only load when needed
const SatelliteMap = dynamic(
  () => import("@/components/map/SatelliteMap").then((m) => ({ default: m.SatelliteMap })),
  { ssr: false, loading: () => <MapLoadingPlaceholder /> }
);

const BuildingScene = dynamic(
  () => import("@/components/three/BuildingScene").then((m) => ({ default: m.BuildingScene })),
  { ssr: false, loading: () => <SceneLoadingPlaceholder /> }
);

const ApartmentGrid = dynamic(
  () => import("@/components/three/ApartmentGrid").then((m) => ({ default: m.ApartmentGrid })),
  { ssr: false }
);

type Phase = "map" | "building" | "apartment" | "confirm";

export function PropertyStep() {
  const { setProperty, setStep, buildingContext } = useBookingStore();
  const [phase, setPhase] = useState<Phase>(buildingContext === "leonardo" ? "building" : "map");
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedApartment, setSelectedApartment] = useState<string | null>(null);

  const handleBuildingSelect = useCallback(() => {
    setProperty({ building: "leonardo", address: "מגדל לאונרדו, באר שבע" });
    setPhase("building");
  }, [setProperty]);

  const handleFloorSelect = useCallback((floor: number) => {
    setSelectedFloor(floor);
    setProperty({ floor: String(floor) });
    setPhase("apartment");
  }, [setProperty]);

  const handleApartmentSelect = useCallback((apartment: string) => {
    setSelectedApartment(apartment);
    setProperty({ apartment });
    setPhase("confirm");
  }, [setProperty]);

  const handleConfirm = () => {
    setProperty({
      building: "leonardo",
      address: "מגדל לאונרדו, באר שבע",
      floor: String(selectedFloor),
      apartment: selectedApartment || "",
      coordinates: { lat: 31.2530, lng: 34.7915 },
    });
    setStep(2);
  };

  const handleReset = () => {
    setSelectedFloor(null);
    setSelectedApartment(null);
    setPhase(buildingContext === "leonardo" ? "building" : "map");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative"
    >
      {/* Header */}
      <div className="text-center mb-4">
        <motion.h2
          key={phase}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-navy"
        >
          {phase === "map" && "בחרו את הנכס במפה"}
          {phase === "building" && "בחרו קומה"}
          {phase === "apartment" && `קומה ${selectedFloor} — בחרו דירה`}
          {phase === "confirm" && "אישור מיקום"}
        </motion.h2>
        <p className="text-navy/50 text-sm mt-1">
          {phase === "map" && "לחצו על המגדל או סובבו את המפה"}
          {phase === "building" && "העבירו את העכבר על הקומה ולחצו לבחירה"}
          {phase === "apartment" && "לחצו על הדירה שלכם"}
          {phase === "confirm" && "הכל נכון? המשיכו לבחירת שירות"}
        </p>
      </div>

      {/* Breadcrumb trail */}
      <div className="flex items-center justify-center gap-1 mb-4 text-xs">
        <span className={`px-2 py-1 rounded-full ${phase === "map" ? "bg-gold text-navy-dark font-bold" : "text-navy/40"}`}>
          מפה
        </span>
        <ChevronRight size={12} className="text-navy/20" />
        <span className={`px-2 py-1 rounded-full ${phase === "building" ? "bg-gold text-navy-dark font-bold" : "text-navy/40"}`}>
          בניין
        </span>
        <ChevronRight size={12} className="text-navy/20" />
        <span className={`px-2 py-1 rounded-full ${phase === "apartment" ? "bg-gold text-navy-dark font-bold" : "text-navy/40"}`}>
          דירה
        </span>
        <ChevronRight size={12} className="text-navy/20" />
        <span className={`px-2 py-1 rounded-full ${phase === "confirm" ? "bg-gold text-navy-dark font-bold" : "text-navy/40"}`}>
          אישור
        </span>
      </div>

      {/* Main viewport */}
      <div className="relative w-full h-[55vh] sm:h-[60vh] rounded-2xl overflow-hidden border border-navy/10 shadow-xl bg-navy/5">
        <AnimatePresence mode="wait">
          {/* Phase: Satellite Map */}
          {phase === "map" && (
            <motion.div
              key="map"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <SatelliteMap onBuildingSelect={handleBuildingSelect} />
            </motion.div>
          )}

          {/* Phase: 3D Building */}
          {(phase === "building" || phase === "apartment") && (
            <motion.div
              key="building"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0"
            >
              <BuildingScene
                onFloorSelect={handleFloorSelect}
                onApartmentSelect={(_, apt) => handleApartmentSelect(apt)}
                selectedFloor={selectedFloor}
                selectedApartment={selectedApartment}
              />

              {/* Apartment grid overlay when floor is selected */}
              {phase === "apartment" && selectedFloor && (
                <ApartmentGrid
                  floor={selectedFloor}
                  onSelect={handleApartmentSelect}
                  selectedApartment={selectedApartment}
                />
              )}
            </motion.div>
          )}

          {/* Phase: Confirmation */}
          {phase === "confirm" && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center bg-gradient-navy"
            >
              <div className="text-center p-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-gold/40"
                >
                  <MapPin size={36} className="text-gold" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-2">מגדל לאונרדו</h3>
                  <div className="flex items-center justify-center gap-3 text-gold font-semibold text-lg">
                    <span>קומה {selectedFloor}</span>
                    <span className="text-white/30">•</span>
                    <span>דירה {selectedApartment}</span>
                  </div>
                  <p className="text-white/40 text-sm mt-3">
                    31.2530°N, 34.7915°E
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center justify-center gap-3 mt-8"
                >
                  <Button variant="gold" size="lg" onClick={handleConfirm} icon={<Check size={18} />}>
                    אישור — המשך לבחירת שירות
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom actions */}
      <div className="flex items-center justify-between mt-4">
        {phase !== "map" && phase !== "confirm" && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-navy/50 hover:text-navy text-sm transition-colors"
          >
            <RotateCcw size={14} />
            התחל מחדש
          </button>
        )}

        {phase === "map" && (
          <button
            onClick={handleBuildingSelect}
            className="flex items-center gap-1.5 text-navy/50 hover:text-gold text-sm transition-colors mr-auto"
          >
            <Building size={14} />
            דלג ובחר מגדל לאונרדו ישירות
          </button>
        )}

        {phase === "confirm" && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-navy/50 hover:text-navy text-sm transition-colors"
          >
            <RotateCcw size={14} />
            שנה בחירה
          </button>
        )}
      </div>
    </motion.div>
  );
}

// Loading placeholders
function MapLoadingPlaceholder() {
  return (
    <div className="w-full h-full bg-navy/10 flex items-center justify-center rounded-2xl">
      <div className="text-center">
        <div className="w-8 h-8 border-3 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-navy/40 text-sm">טוען מפת לוויין...</p>
      </div>
    </div>
  );
}

function SceneLoadingPlaceholder() {
  return (
    <div className="w-full h-full bg-navy/5 flex items-center justify-center rounded-2xl">
      <div className="text-center">
        <div className="w-8 h-8 border-3 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-navy/40 text-sm">טוען מודל תלת מימדי...</p>
      </div>
    </div>
  );
}
