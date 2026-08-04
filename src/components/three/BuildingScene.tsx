"use client";

import { Suspense, useState, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { TowerModel } from "./TowerModel";
import { GoldParticles } from "./GoldParticles";
import { CameraController } from "./CameraController";

interface BuildingSceneProps {
  onFloorSelect: (floor: number) => void;
  onApartmentSelect: (floor: number, apartment: string) => void;
  selectedFloor: number | null;
  selectedApartment: string | null;
}

export function BuildingScene({
  onFloorSelect,
  onApartmentSelect,
  selectedFloor,
  selectedApartment,
}: BuildingSceneProps) {
  const [hoveredFloor, setHoveredFloor] = useState<number | null>(null);

  const handleFloorHover = useCallback((floor: number | null) => {
    setHoveredFloor(floor);
  }, []);

  return (
    <div className="w-full h-full relative rounded-2xl overflow-hidden">
      <Canvas
        camera={{ position: [8, 6, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[5, 10, 5]}
            intensity={1.2}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[-5, 5, -5]} intensity={0.3} color="#c8a54d" />

          {/* Environment for reflections */}
          <Environment preset="city" />

          {/* The Tower */}
          <TowerModel
            onFloorSelect={onFloorSelect}
            onFloorHover={handleFloorHover}
            hoveredFloor={hoveredFloor}
            selectedFloor={selectedFloor}
          />

          {/* Ground shadow */}
          <ContactShadows
            position={[0, -0.01, 0]}
            opacity={0.4}
            scale={20}
            blur={2}
            far={10}
          />

          {/* Ambient particles */}
          <GoldParticles />

          {/* Camera animation */}
          <CameraController selectedFloor={selectedFloor} />
        </Suspense>
      </Canvas>

      {/* Floor indicator overlay */}
      {hoveredFloor !== null && !selectedFloor && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-navy/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-gold/30 pointer-events-none">
          קומה {hoveredFloor}
        </div>
      )}
    </div>
  );
}
