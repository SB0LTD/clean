"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

// Leonardo Plaza City Tower coordinates (Beer Sheva)
const LEONARDO_COORDS: [number, number] = [34.7915, 31.2530];
const INITIAL_ZOOM = 14;
const FINAL_ZOOM = 17.5;

interface SatelliteMapProps {
  onBuildingSelect: () => void;
  className?: string;
}

export function SatelliteMap({ onBuildingSelect, className = "" }: SatelliteMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          "satellite": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
            ],
            tileSize: 256,
            attribution: "",
          },
        },
        layers: [
          {
            id: "satellite-layer",
            type: "raster",
            source: "satellite",
            minzoom: 0,
            maxzoom: 19,
          },
        ],
      },
      center: LEONARDO_COORDS,
      zoom: INITIAL_ZOOM,
      pitch: 60,
      bearing: -20,
    });

    mapRef.current = map;

    map.on("load", () => {
      setMapLoaded(true);

      // Add golden glow circle around Leonardo Tower
      map.addSource("leonardo-glow", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: {
            type: "Point",
            coordinates: LEONARDO_COORDS,
          },
          properties: {},
        },
      });

      // Outer pulse ring
      map.addLayer({
        id: "leonardo-pulse-outer",
        type: "circle",
        source: "leonardo-glow",
        paint: {
          "circle-radius": 60,
          "circle-color": "rgba(200, 165, 77, 0.08)",
          "circle-stroke-color": "rgba(200, 165, 77, 0.3)",
          "circle-stroke-width": 2,
        },
      });

      // Inner glow
      map.addLayer({
        id: "leonardo-pulse-inner",
        type: "circle",
        source: "leonardo-glow",
        paint: {
          "circle-radius": 30,
          "circle-color": "rgba(200, 165, 77, 0.15)",
          "circle-stroke-color": "rgba(200, 165, 77, 0.6)",
          "circle-stroke-width": 3,
        },
      });

      // Center dot
      map.addLayer({
        id: "leonardo-center",
        type: "circle",
        source: "leonardo-glow",
        paint: {
          "circle-radius": 8,
          "circle-color": "#c8a54d",
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 2,
        },
      });

      // Cinematic fly-in animation
      setTimeout(() => {
        map.flyTo({
          center: LEONARDO_COORDS,
          zoom: FINAL_ZOOM,
          pitch: 65,
          bearing: 30,
          duration: 3000,
          essential: true,
          curve: 1.4,
        });

        setTimeout(() => setIsAnimating(false), 3200);
      }, 500);
    });

    // Click handler on the building marker
    map.on("click", "leonardo-center", () => {
      onBuildingSelect();
    });
    map.on("click", "leonardo-pulse-inner", () => {
      onBuildingSelect();
    });

    map.on("mouseenter", "leonardo-center", () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", "leonardo-center", () => {
      map.getCanvas().style.cursor = "";
    });

    // Pulse animation using setInterval
    let pulsePhase = 0;
    const pulseInterval = setInterval(() => {
      pulsePhase += 0.05;
      const outerRadius = 60 + Math.sin(pulsePhase) * 15;
      const innerRadius = 30 + Math.sin(pulsePhase * 1.5) * 8;
      const outerOpacity = 0.08 + Math.sin(pulsePhase) * 0.04;

      if (map.getLayer("leonardo-pulse-outer")) {
        map.setPaintProperty("leonardo-pulse-outer", "circle-radius", outerRadius);
        map.setPaintProperty("leonardo-pulse-outer", "circle-color", `rgba(200, 165, 77, ${outerOpacity})`);
      }
      if (map.getLayer("leonardo-pulse-inner")) {
        map.setPaintProperty("leonardo-pulse-inner", "circle-radius", innerRadius);
      }
    }, 50);

    return () => {
      clearInterval(pulseInterval);
      map.remove();
    };
  }, [onBuildingSelect]);

  return (
    <div className={`relative w-full h-full rounded-2xl overflow-hidden ${className}`}>
      <div ref={mapContainer} className="absolute inset-0" />

      {/* Loading overlay */}
      <AnimatePresence>
        {!mapLoaded && (
          <motion.div
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-navy flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-10 h-10 border-3 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-white/60 text-sm">טוען מפת לוויין...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instruction overlay */}
      <AnimatePresence>
        {mapLoaded && !isAnimating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 bg-navy/90 backdrop-blur-sm border border-gold/30 rounded-full px-5 py-2.5 pointer-events-none"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              <span className="text-white text-sm font-medium">לחצו על המגדל לבחירת דירה</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Building label */}
      <AnimatePresence>
        {mapLoaded && !isAnimating && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: "spring" }}
            onClick={onBuildingSelect}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gold text-navy-dark font-bold px-5 py-2.5 rounded-full shadow-lg shadow-gold/30 hover:scale-105 transition-transform cursor-pointer"
          >
            מגדל לאונרדו — בחר
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
