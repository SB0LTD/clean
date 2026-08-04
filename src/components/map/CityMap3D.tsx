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
    const zoom = initialZoom || 14;

    // Use OpenFreeMap liberty style — free, no API key, includes all OSM building data
    // Fall back to raster background if vector tiles don't render
    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          "raster-tiles": {
            type: "raster",
            tiles: [
              "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            ],
            tileSize: 256,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          },
          "openmaptiles": {
            type: "vector",
            url: "https://tiles.openfreemap.org/planet",
          },
        },
        layers: [
          {
            id: "raster-background",
            type: "raster",
            source: "raster-tiles",
            minzoom: 0,
            maxzoom: 19,
          },
        ],
        glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
      },
      center,
      zoom,
      pitch: 55,
      bearing: -15,
      maxBounds: [[34.55, 31.95], [35.0, 32.25]],
    });

    mapRef.current = map;

    // Timeout fallback
    const loadTimeout = setTimeout(() => setMapLoaded(true), 5000);

    // Show map as soon as style is parsed (don't wait for all tiles)
    map.once("styledata", () => {
      clearTimeout(loadTimeout);
      setMapLoaded(true);
      // Force resize in case container dimensions weren't ready at init
      setTimeout(() => map.resize(), 100);
    });

    map.on("load", () => {
      clearTimeout(loadTimeout);
      setMapLoaded(true);
      // Force resize again after full load
      map.resize();

      // Replace the flat 2D building layer with 3D extruded buildings
      // The OpenFreeMap dark style already has a "building" layer — we replace it
      if (map.getLayer("building")) {
        map.removeLayer("building");
      }

      // Add 3D building extrusions using the existing openmaptiles source
      map.addLayer({
        id: "3d-buildings",
        source: "openmaptiles",
        "source-layer": "building",
        type: "fill-extrusion",
        minzoom: 13,
        paint: {
          "fill-extrusion-color": [
            "interpolate", ["linear"], ["get", "render_height"],
            0, "#d4c5a0",
            20, "#c8a54d",
            50, "#a07e2e",
            100, "#7a5f22",
          ],
          "fill-extrusion-height": [
            "interpolate", ["linear"], ["zoom"],
            13, 0,
            14.5, ["get", "render_height"],
          ],
          "fill-extrusion-base": [
            "interpolate", ["linear"], ["zoom"],
            13, 0,
            14.5, ["get", "render_min_height"],
          ],
          "fill-extrusion-opacity": 0.9,
        },
      });

      // Add click handler
      map.on("click", "3d-buildings", (e) => {
        if (!e.features || e.features.length === 0) return;

        const coords = { lat: e.lngLat.lat, lng: e.lngLat.lng };
        setSelectedBuilding(coords);

        // Highlight clicked building
        // Fly to it
        map.flyTo({
          center: [e.lngLat.lng, e.lngLat.lat],
          zoom: Math.max(map.getZoom(), 17),
          pitch: 60,
          duration: 1000,
        });

        // Reverse geocode
        reverseGeocode(coords.lat, coords.lng).then((address) => {
          onBuildingSelect(coords, address || undefined);
        });
      });

      // Also allow clicking anywhere (not just buildings)
      map.on("click", (e) => {
        // Check if we clicked a building first
        const features = map.queryRenderedFeatures(e.point, { layers: ["3d-buildings"] });
        if (features.length > 0) return; // Already handled by building click

        const coords = { lat: e.lngLat.lat, lng: e.lngLat.lng };
        setSelectedBuilding(coords);

        map.flyTo({
          center: [e.lngLat.lng, e.lngLat.lat],
          zoom: Math.max(map.getZoom(), 17),
          pitch: 60,
          duration: 1000,
        });

        reverseGeocode(coords.lat, coords.lng).then((address) => {
          onBuildingSelect(coords, address || undefined);
        });
      });

      // Cursor
      map.on("mouseenter", "3d-buildings", () => {
        map.getCanvas().style.cursor = "pointer";
      });
      map.on("mouseleave", "3d-buildings", () => {
        map.getCanvas().style.cursor = "";
      });

      // Initial fly-in animation
      setTimeout(() => {
        map.flyTo({
          center,
          zoom: 14.5,
          pitch: 60,
          bearing: 10,
          duration: 2500,
        });
      }, 300);
    });

    // Navigation controls
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-left");

    // Observe container resize and tell map to update
    const resizeObserver = new ResizeObserver(() => {
      map.resize();
    });
    if (mapContainer.current) {
      resizeObserver.observe(mapContainer.current);
    }

    return () => {
      clearTimeout(loadTimeout);
      resizeObserver.disconnect();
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

        const coords = { lat: latitude, lng: longitude };
        setSelectedBuilding(coords);
        reverseGeocode(latitude, longitude).then((address) => {
          onBuildingSelect(coords, address || undefined);
        });
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [onBuildingSelect]);

  // Fly to city
  const flyToCity = (cityId: keyof typeof CITIES) => {
    const city = CITIES[cityId];
    mapRef.current?.flyTo({
      center: city.center,
      zoom: 14.5,
      pitch: 55,
      duration: 1500,
    });
  };

  return (
    <div className={`relative w-full rounded-2xl overflow-hidden ${className}`} style={{ height: "100%" }}>
      <div ref={mapContainer} className="w-full h-full" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }} />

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

        {/* Locate me */}
        <button
          onClick={handleLocateMe}
          disabled={locating}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/90 backdrop-blur-sm rounded-lg text-navy-dark text-xs font-bold hover:bg-gold transition-all pointer-events-auto disabled:opacity-50"
        >
          {locating ? (
            <span className="w-3 h-3 border-2 border-navy-dark border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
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
              <span className="text-white/80 text-xs font-medium">מיקום נבחר</span>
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
            transition={{ delay: 2.5 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-navy/90 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 z-20 pointer-events-none"
          >
            <span className="text-white/60 text-xs">לחצו על הבניין שלכם או השתמשו ב&quot;המיקום שלי&quot;</span>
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
