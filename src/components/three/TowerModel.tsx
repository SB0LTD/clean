"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { FloorSlice } from "./FloorSlice";
import * as THREE from "three";

interface TowerModelProps {
  onFloorSelect: (floor: number) => void;
  onFloorHover: (floor: number | null) => void;
  hoveredFloor: number | null;
  selectedFloor: number | null;
}

const TOTAL_FLOORS = 37;
const FLOOR_HEIGHT = 0.22;
const GAP = 0.015;

// Leonardo Tower proportions: tall and slim, rectangular cross-section
// Wider on the narrow side, with slight setbacks
const BASE_WIDTH = 2.0; // Front face
const BASE_DEPTH = 1.2; // Side face (slim)

export function TowerModel({
  onFloorSelect,
  onFloorHover,
  hoveredFloor,
  selectedFloor,
}: TowerModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Gentle rotation when no floor is selected
  useFrame((state) => {
    if (groupRef.current && !selectedFloor) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.12;
    }
  });

  // Calculate floor positions with Leonardo-like proportions
  const floors = useMemo(() => {
    return Array.from({ length: TOTAL_FLOORS }, (_, i) => {
      const floor = i + 1;
      const y = i * (FLOOR_HEIGHT + GAP);

      // Leonardo has a podium at the base (wider) then the tower narrows slightly
      let width = BASE_WIDTH;
      let depth = BASE_DEPTH;

      if (floor <= 3) {
        // Podium / lobby levels — slightly wider
        width = BASE_WIDTH + 0.3;
        depth = BASE_DEPTH + 0.2;
      } else if (floor <= 5) {
        // Transition floors
        const t = (floor - 3) / 2;
        width = BASE_WIDTH + 0.3 * (1 - t);
        depth = BASE_DEPTH + 0.2 * (1 - t);
      } else if (floor >= 35) {
        // Top floors — very slight taper
        const t = (floor - 35) / 2;
        width = BASE_WIDTH - t * 0.05;
        depth = BASE_DEPTH - t * 0.03;
      }

      return { floor, y, width, depth };
    });
  }, []);

  const totalHeight = TOTAL_FLOORS * (FLOOR_HEIGHT + GAP);
  const offsetY = -totalHeight / 2;

  return (
    <group ref={groupRef} position={[0, offsetY + 1.5, 0]}>
      {/* Ground platform */}
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <cylinderGeometry args={[3, 3.2, 0.1, 32]} />
        <meshStandardMaterial color="#1a2340" metalness={0.1} roughness={0.9} opacity={0.3} transparent />
      </mesh>

      {/* Podium base — concrete-looking lobby */}
      <mesh position={[0, -0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[BASE_WIDTH + 0.5, 0.2, BASE_DEPTH + 0.4]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.1} roughness={0.8} />
      </mesh>

      {/* Entrance canopy */}
      <mesh position={[0, -0.02, BASE_DEPTH / 2 + 0.25]} castShadow>
        <boxGeometry args={[1.2, 0.03, 0.4]} />
        <meshStandardMaterial color="#c8a54d" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Tower floors */}
      {floors.map(({ floor, y, width, depth }) => (
        <FloorSlice
          key={floor}
          floor={floor}
          position={[0, y, 0]}
          width={width}
          depth={depth}
          height={FLOOR_HEIGHT}
          isHovered={hoveredFloor === floor}
          isSelected={selectedFloor === floor}
          isExpanded={selectedFloor === floor}
          isDimmed={selectedFloor !== null && selectedFloor !== floor}
          onHover={(hovered) => onFloorHover(hovered ? floor : null)}
          onClick={() => onFloorSelect(floor)}
        />
      ))}

      {/* Vertical accent lines — like the real tower's facade columns */}
      {[-0.7, -0.3, 0.3, 0.7].map((x, i) => (
        <mesh key={`col-${i}`} position={[x, totalHeight / 2, BASE_DEPTH / 2 + 0.01]}>
          <boxGeometry args={[0.02, totalHeight - 1, 0.01]} />
          <meshStandardMaterial color="#ffffff" metalness={0.3} roughness={0.5} opacity={0.15} transparent />
        </mesh>
      ))}

      {/* Back face accent lines */}
      {[-0.7, -0.3, 0.3, 0.7].map((x, i) => (
        <mesh key={`col-back-${i}`} position={[x, totalHeight / 2, -(BASE_DEPTH / 2 + 0.01)]}>
          <boxGeometry args={[0.02, totalHeight - 1, 0.01]} />
          <meshStandardMaterial color="#ffffff" metalness={0.3} roughness={0.5} opacity={0.1} transparent />
        </mesh>
      ))}

      {/* Rooftop structure */}
      <group position={[0, totalHeight + 0.05, 0]}>
        {/* Flat roof slab */}
        <mesh castShadow>
          <boxGeometry args={[BASE_WIDTH + 0.1, 0.08, BASE_DEPTH + 0.1]} />
          <meshStandardMaterial color="#333333" metalness={0.2} roughness={0.7} />
        </mesh>

        {/* Mechanical room */}
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[BASE_WIDTH * 0.5, 0.4, BASE_DEPTH * 0.6]} />
          <meshStandardMaterial color="#2a3558" metalness={0.2} roughness={0.6} />
        </mesh>

        {/* Antenna mast */}
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.015, 0.02, 1.0, 8]} />
          <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Red aviation light */}
        <mesh position={[0, 1.35, 0]}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshStandardMaterial color="#ff3333" emissive="#ff3333" emissiveIntensity={0.8} />
        </mesh>

        {/* "LEONARDO" sign glow - represented as a gold strip */}
        <mesh position={[0, 0.55, BASE_DEPTH * 0.3 + 0.01]}>
          <boxGeometry args={[BASE_WIDTH * 0.4, 0.08, 0.01]} />
          <meshStandardMaterial color="#c8a54d" emissive="#c8a54d" emissiveIntensity={0.4} metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Side balcony accents on every 3rd floor */}
      {floors.filter(f => f.floor > 5 && f.floor % 3 === 0).map(({ floor, y, width }) => (
        <mesh key={`balcony-${floor}`} position={[width / 2 + 0.05, y, 0]} castShadow>
          <boxGeometry args={[0.08, FLOOR_HEIGHT * 0.6, BASE_DEPTH * 0.8]} />
          <meshStandardMaterial color="#e0e0e0" metalness={0.1} roughness={0.8} opacity={0.4} transparent />
        </mesh>
      ))}
    </group>
  );
}
