"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Building, Navigation, Search, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useBookingStore } from "@/lib/store";
import { PropertyConfigurator } from "./PropertyConfigurator";
import dynamic from "next/dynamic";

// Lazy load heavy components
const CityMap3D = dynamic(
  () => import("@/components/map/CityMap3D").then((m) => ({ default: m.CityMap3D })),
  { ssr: false, loading: () => <MapPlaceholder /> }
);

const AddressSearch = dynamic(
  () => import("@/components/map/AddressSearch").then((m) => ({ default: m.AddressSearch })),
  { ssr: false }
);

const SatelliteMap = dynamic(
  () => import("@/components/map/SatelliteMap").then((m) => ({ default: m.SatelliteMap })),
  { ssr: false, loading: () => <MapPlaceholder /> }
);

const BuildingScene = dynamic(
  () => import("@/components/three/BuildingScene").then((m) => ({ default: m.BuildingScene })),
  { ssr: false, loading: () => <MapPlaceholder /> }
);

const ApartmentGrid = dynamic(
  () => import("@/components/three/ApartmentGrid").then((m) => ({ default: m.ApartmentGrid })),
  { ssr: false }
);

type Mode = "choose" | "general-map" | "general-configure" | "leonardo-map" | "leonardo-building" | "leonardo-apartment" | "leonardo-confirm";

export function PropertyStep() {
  const { setProperty, setStep, buildingContext } = useBookingStore();

  // Determine initial mode based on context
  const initialMode: Mode = buildingContext === "leonardo" ? "leonardo-building" : "choose";
  const [mode, setMode] = useState<Mode>(initialMode);

  // General flow state
  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<string>("");

  // Leonardo flow state
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedApartment, setSelectedApartment] = useState<string | null>(null);

  // ─── General Flow Handlers ──────────────────────────────────────
  const handleBuildingSelect = useCallback((coords: { lat: number; lng: number }, address?: string) => {
    setSelectedCoords(coords);
    setSelectedAddress(address || `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`);
    setMode("general-configure");
  }, []);

  const handleAddressSelect = useCallback((coords: { lat: number; lng: number }, address: string) => {
    setSelectedCoords(coords);
    setSelectedAddress(address);
    setMode("general-configure");
  }, []);

  const handleGeneralConfirm = () => {
    setStep(2);
  };

  // ─── Leonardo Flow Handlers ─────────────────────────────────────
  const handleLeonardoMapSelect = useCallback(() => {
    setProperty({ building: "leonardo", address: "מגדל לאונרדו, באר שבע" });
    setMode("leonardo-building");
  }, [setProperty]);

  const handleFloorSelect = useCallback((floor: number) => {
    setSelectedFloor(floor);
    setProperty({ floor: String(floor) });
    setMode("leonardo-apartment");
  }, [setProperty]);

  const handleApartmentSelect = useCallback((apartment: string) => {
    setSelectedApartment(apartment);
    setProperty({
      apartment,
      building: "leonardo",
      address: "מגדל לאונרדו, באר שבע",
      floor: String(selectedFloor),
      coordinates: { lat: 31.2530, lng: 34.7915 },
    });
    setMode("leonardo-confirm");
  }, [setProperty, selectedFloor]);

  const handleLeonardoConfirm = () => {
    setStep(2);
  };

  const handleReset = () => {
    setSelectedCoords(null);
    setSelectedAddress("");
    setSelectedFloor(null);
    setSelectedApartment(null);
    setMode(buildingContext === "leonardo" ? "leonardo-building" : "choose");
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* ─── MODE: Choose (General entry) ─── */}
      {mode === "choose" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-navy mb-2">איפה הנכס שלכם?</h2>
          <p className="text-navy/50 text-sm mb-8">בחרו את הדרך הנוחה לכם לזהות את המיקום</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-6">
            <button
              onClick={() => setMode("general-map")}
              className="p-6 rounded-2xl border-2 border-gray-200 hover:border-gold/40 hover:bg-gold/5 transition-all text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center mx-auto mb-3 transition-colors">
                <MapPin size={24} className="text-navy/40 group-hover:text-gold transition-colors" />
              </div>
              <div className="font-bold text-navy text-sm">מפה תלת מימדית</div>
              <div className="text-navy/40 text-xs mt-1">לחצו על הבניין במפה</div>
            </button>

            <button
              onClick={() => {
                setMode("general-map");
                // Will trigger geolocation from inside the map
              }}
              className="p-6 rounded-2xl border-2 border-gray-200 hover:border-gold/40 hover:bg-gold/5 transition-all text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center mx-auto mb-3 transition-colors">
                <Navigation size={24} className="text-navy/40 group-hover:text-gold transition-colors" />
              </div>
              <div className="font-bold text-navy text-sm">המיקום שלי</div>
              <div className="text-navy/40 text-xs mt-1">זיהוי אוטומטי ב-GPS</div>
            </button>

            <button
              onClick={() => setMode("general-map")}
              className="p-6 rounded-2xl border-2 border-gray-200 hover:border-gold/40 hover:bg-gold/5 transition-all text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center mx-auto mb-3 transition-colors">
                <Search size={24} className="text-navy/40 group-hover:text-gold transition-colors" />
              </div>
              <div className="font-bold text-navy text-sm">חיפוש כתובת</div>
              <div className="text-navy/40 text-xs mt-1">הקלידו רחוב ומספר</div>
            </button>
          </div>

          {/* Leonardo shortcut */}
          <button
            onClick={() => {
              setProperty({ building: "leonardo" });
              setMode("leonardo-building");
            }}
            className="inline-flex items-center gap-2 text-navy/40 hover:text-gold text-xs transition-colors"
          >
            <Building size={12} />
            דיירי מגדל לאונרדו? לחצו כאן
          </button>
        </motion.div>
      )}

      {/* ─── MODE: General Map (3D city) ─── */}
      {mode === "general-map" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-navy">בחרו את הבניין שלכם</h2>
            <button onClick={handleReset} className="text-navy/40 hover:text-navy text-xs flex items-center gap-1">
              <RotateCcw size={12} />
              חזרה
            </button>
          </div>

          {/* Address search bar */}
          <div className="mb-3">
            <AddressSearch onSelect={handleAddressSelect} />
          </div>

          {/* 3D Map */}
          <div className="h-[50vh] sm:h-[55vh] rounded-2xl overflow-hidden border border-navy/10 shadow-xl">
            <CityMap3D onBuildingSelect={handleBuildingSelect} />
          </div>

          <p className="text-navy/30 text-xs text-center mt-3">
            תל אביב ורמת גן נתמכות. לחצו על בניין או השתמשו בחיפוש/מיקום.
          </p>
        </motion.div>
      )}

      {/* ─── MODE: General Configure (property details) ─── */}
      {mode === "general-configure" && selectedCoords && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-navy">פרטי הנכס</h2>
            <button onClick={() => setMode("general-map")} className="text-navy/40 hover:text-navy text-xs flex items-center gap-1">
              <RotateCcw size={12} />
              שנה כתובת
            </button>
          </div>

          <PropertyConfigurator
            address={selectedAddress}
            coords={selectedCoords}
            onConfirm={handleGeneralConfirm}
          />
        </motion.div>
      )}

      {/* ─── MODE: Leonardo Map ─── */}
      {mode === "leonardo-map" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="text-xl font-bold text-navy mb-3 text-center">מגדל לאונרדו</h2>
          <div className="h-[55vh] rounded-2xl overflow-hidden border border-navy/10 shadow-xl">
            <SatelliteMap onBuildingSelect={handleLeonardoMapSelect} />
          </div>
        </motion.div>
      )}

      {/* ─── MODE: Leonardo Building (3D Tower) ─── */}
      {(mode === "leonardo-building" || mode === "leonardo-apartment") && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-navy">
              {mode === "leonardo-building" ? "בחרו קומה" : `קומה ${selectedFloor} — בחרו דירה`}
            </h2>
            <button onClick={handleReset} className="text-navy/40 hover:text-navy text-xs flex items-center gap-1">
              <RotateCcw size={12} />
              חזרה
            </button>
          </div>

          <div className="relative h-[55vh] rounded-2xl overflow-hidden border border-navy/10 shadow-xl">
            <BuildingScene
              onFloorSelect={handleFloorSelect}
              onApartmentSelect={(_, apt) => handleApartmentSelect(apt)}
              selectedFloor={selectedFloor}
              selectedApartment={selectedApartment}
            />

            {mode === "leonardo-apartment" && selectedFloor && (
              <ApartmentGrid
                floor={selectedFloor}
                onSelect={handleApartmentSelect}
                selectedApartment={selectedApartment}
              />
            )}
          </div>
        </motion.div>
      )}

      {/* ─── MODE: Leonardo Confirm ─── */}
      {mode === "leonardo-confirm" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="max-w-sm mx-auto bg-gradient-navy rounded-2xl p-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-gold/30"
            >
              <MapPin size={28} className="text-gold" />
            </motion.div>

            <h3 className="text-xl font-bold text-white mb-1">מגדל לאונרדו</h3>
            <p className="text-gold font-semibold">
              קומה {selectedFloor} • דירה {selectedApartment}
            </p>
            <p className="text-white/30 text-xs mt-2">31.2530°N, 34.7915°E</p>

            <Button variant="gold" size="lg" className="w-full mt-6" onClick={handleLeonardoConfirm}>
              אישור — המשך לבחירת שירות
            </Button>
          </div>

          <button onClick={handleReset} className="mt-4 text-navy/40 hover:text-navy text-xs flex items-center gap-1 mx-auto">
            <RotateCcw size={12} />
            שנה בחירה
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

function MapPlaceholder() {
  return (
    <div className="w-full h-full bg-navy/5 flex items-center justify-center rounded-2xl">
      <div className="text-center">
        <div className="w-8 h-8 border-3 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-navy/40 text-sm">טוען...</p>
      </div>
    </div>
  );
}
