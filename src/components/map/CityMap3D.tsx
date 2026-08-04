"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

// Supported cities
const CITIES = {
  "tel-aviv": { center: [34.7818, 32.0853] as [number, number], zoom: 14, label: "תל אביב" },
  "ramat-gan": { center: [34.8113, 32.0680] as [number, number], zoom: 14, label: "רמת גן" },
};

interface CityMap3DProps {
  onBuildingSelect: (coords: { lat: number; lng: number }, address?: string) => void;
  initialCenter?: [number, number];
  initialZoom?: number;
  className?: string;
}

export function CityMap3D({
  onBuildingSelect,
  initialCenter,
  initialZoom,
  className = "",
}: CityMap3DProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [selectedBuilding, setSelectedBuilding] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    if (!mapContainer.current) return;

    const center = initialCenter || CITIES["tel-aviv"].center;
    const zoom = initialZoom || 15;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
      center,
      zoom,
      pitch: 55,
      bearing: -15,
      maxBounds: [[34.5, 31.9], [35.0, 32.3]], // Limit to TLV + Ramat Gan area
    });

    mapRef.current = map;

    map.on("load", () => {
      setMapLoaded(true);

      // Add 3D buildings from OpenMapTiles
      const layers = map.getStyle().layers;
      // Find the first symbol layer to insert buildings below labels
      let labelLayerId: string | undefined;
      for (const layer of layers || []) {
        if (layer.type === "symbol" && (layer as any).layout?.["text-field"]) {
          labelLayerId = layer.id;
          break;
        }
      }

      // Add 3D building extrusions
      map.addSource("openmaptiles", {
        type: "vector",
        url: "https://api.maptiler.com/tiles/v3/tiles.json?key=get_your_own_OpIi9ZULNHzrESv6T2vL",
      });

      // Use the existing building source from the style if available, otherwise add our extrusion layer
      if (!map.getLayer("3d-buildings")) {
        try {
          map.addLayer(
            {
              id: "3d-buildings",
              source: "carto",
              "source-layer": "building",
              type: "fill-extrusion",
              minzoom: 14,
              paint: {
                "fill-extrusion-color": [
                  "case",
                  ["boolean", ["feature-state", "selected"], false],
                  "#c8a54d", // Gold when selected
                  ["boolean", ["feature-state", "hover"], false],
                  "#4a5578", // Lighter navy on hover
                  "#2a3558", // Default navy
                ],
                "fill-extrusion-height": [
                  "interpolate", ["linear"], ["zoom"],
                  14, 0,
                  15, ["*", ["get", "render_height"], 1],
                ],
                "fill-extrusion-base": [
                  "interpolate", ["linear"], ["zoom"],
                  14, 0,
                  15, ["get", "render_min_height"],
                ],
                "fill-extrusion-opacity": 0.85,
              },
            },
            labelLayerId
          );
        } catch {
          // Layer source might not exist in this style — use a simpler approach
        }
      }

      // Add click handler for buildings
      map.on("click", (e) => {
        const features = map.queryRenderedFeatures(e.point, {
          layers: map.getLayer("3d-buildings") ? ["3d-buildings"] : undefined,
        });

        const coords = { lat: e.lngLat.lat, lng: e.lngLat.lng };
        setSelectedBuilding(coords);

        // Reverse geocode to get address
        reverseGeocode(coords.lat, coords.lng).then((address) => {
          onBuildingSelect(coords, address || undefined);
        });

        // Fly to the clicked position
        map.flyTo({
          center: [e.lngLat.lng, e.lngLat.lat],
          zoom: Math.max(map.getZoom(), 17),
          pitch: 60,
          duration: 1000,
        });
      });

      // Cursor style
      map.on("mousemove", () => {
        map.getCanvas().style.cursor = "pointer";
      });

      // Initial fly-in animation
      setTimeout(() => {
        map.flyTo({
          center,
          zoom: zoom + 1,
          pitch: 60,
          bearing: 10,
          duration: 2000,
        });
      }, 500);
    });

    // Add navigation controls
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-left");

    return () => {
      map.remove();
    };
  }, [initialCenter, initialZoom, onBuildingSelect]);

  // Geolocation
  const handleLocateMe = useCallback(() => {
    if (!navigator.geolocation || !mapRef.current) return;
    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocating(false);

        mapRef.current?.flyTo({
          center: [longitude, latitude],
          zoom: 17,
          pitch: 60,
          duration: 2000,
        });

        // Auto-select the location
        const coords = { lat: latitude, lng: longitude };
        setSelectedBuilding(coords);
        reverseGeocode(latitude, longitude).then((address) => {
          onBuildingSelect(coords, address || undefined);
        });
      },
      () => {
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [onBuildingSelect]);

  // Fly to city
  const flyToCity = (cityId: keyof typeof CITIES) => {
    const city = CITIES[cityId];
    mapRef.current?.flyTo({
      center: city.center,
      zoom: city.zoom + 1,
      pitch: 55,
      duration: 1500,
    });
  };

  return (
    <div className={`relative w-full h-full rounded-2xl overflow-hidden ${className}`}>
      <div ref={mapContainer} className="absolute inset-0" />

      {/* Loading overlay */}
      <AnimatePresence>
        {!mapLoaded && (
          <motion.div
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-navy flex items-center justify-center z-10"
          >
            <div className="text-center">
              <div className="w-10 h-10 border-3 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-white/60 text-sm">טוען מפת תלת מימד...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top controls */}
      <div className="absolute top-3 right-3 left-3 flex items-center justify-between z-20 pointer-events-none">
        {/* City switcher */}
        <div className="flex gap-1.5 pointer-events-auto">
          {Object.entries(CITIES).map(([id, city]) => (
            <button
              key={id}
              onClick={() => flyToCity(id as keyof typeof CITIES)}
              className="px-3 py-1.5 bg-navy/90 backdrop-blur-sm border border-white/10 rounded-lg text-white/70 text-xs font-medium hover:border-gold/30 hover:text-gold transition-all"
            >
              {city.label}
            </button>
          ))}
        </div>

        {/* Locate me button */}
        <button
          onClick={handleLocateMe}
          disabled={locating}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/90 backdrop-blur-sm rounded-lg text-navy-dark text-xs font-bold hover:bg-gold transition-all pointer-events-auto disabled:opacity-50"
        >
          {locating ? (
            <span className="w-3 h-3 border-2 border-navy-dark border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
            </svg>
          )}
          המיקום שלי
        </button>
      </div>

      {/* Selected building indicator */}
      <AnimatePresence>
        {selectedBuilding && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-4 left-4 right-4 bg-navy/95 backdrop-blur-md border border-gold/20 rounded-xl p-3 z-20"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              <span className="text-white/80 text-xs font-medium">בניין נבחר</span>
              <span className="text-white/40 text-[10px] mr-auto" dir="ltr">
                {selectedBuilding.lat.toFixed(5)}, {selectedBuilding.lng.toFixed(5)}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions */}
      <AnimatePresence>
        {mapLoaded && !selectedBuilding && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 2 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-navy/90 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 z-20 pointer-events-none"
          >
            <span className="text-white/60 text-xs">לחצו על הבניין שלכם במפה או השתמשו ב&quot;המיקום שלי&quot;</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Reverse Geocode ────────────────────────────────────────────────
async function reverseGeocode(lat: number, lng: number): Promise<string | null> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1&accept-language=he`,
      { headers: { "User-Agent": "SB0Clean/1.0" } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data.address;
    if (addr) {
      const parts = [addr.road, addr.house_number, addr.city || addr.town || addr.suburb].filter(Boolean);
      return parts.join(" ") || data.display_name?.split(",").slice(0, 3).join(", ") || null;
    }
    return data.display_name?.split(",").slice(0, 3).join(", ") || null;
  } catch {
    return null;
  }
}
