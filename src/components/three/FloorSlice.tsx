"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useSpring, animated } from "@react-spring/three";
import * as THREE from "three";

interface FloorSliceProps {
  floor: number;
  position: [number, number, number];
  width: number;
  depth: number;
  height: number;
  isHovered: boolean;
  isSelected: boolean;
  isExpanded: boolean;
  isDimmed: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}

// Color palette for floor groups
function getFloorColor(floor: number, isHovered: boolean, isSelected: boolean): string {
  if (isSelected) return "#c8a54d"; // Gold
  if (isHovered) return "#e8cc7a"; // Light gold

  // Gradient from navy to lighter navy as floors go up
  const t = floor / 30;
  const r = Math.round(26 + t * 20);
  const g = Math.round(35 + t * 25);
  const b = Math.round(64 + t * 30);
  return `rgb(${r}, ${g}, ${b})`;
}

export function FloorSlice({
  floor,
  position,
  width,
  depth,
  height,
  isHovered,
  isSelected,
  isExpanded,
  isDimmed,
  onHover,
  onClick,
}: FloorSliceProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Animated spring for expansion and glow
  const { scale, emissiveIntensity, opacity, posX } = useSpring({
    scale: isSelected ? 1.05 : isHovered ? 1.02 : 1,
    emissiveIntensity: isSelected ? 0.4 : isHovered ? 0.2 : 0,
    opacity: isDimmed ? 0.3 : 1,
    posX: isExpanded ? 0.8 : 0,
    config: { mass: 1, tension: 280, friction: 25 },
  });

  // Subtle pulse on selected floor
  useFrame((state) => {
    if (meshRef.current && isSelected) {
      const pulse = Math.sin(state.clock.elapsedTime * 3) * 0.01;
      meshRef.current.scale.setScalar(1.05 + pulse);
    }
  });

  const color = getFloorColor(floor, isHovered, isSelected);

  return (
    <animated.mesh
      ref={meshRef}
      position-x={posX}
      position-y={position[1]}
      position-z={position[2]}
      scale={scale}
      onPointerEnter={(e) => {
        e.stopPropagation();
        onHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerLeave={(e) => {
        e.stopPropagation();
        onHover(false);
        document.body.style.cursor = "default";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[width, height, depth]} />
      <animated.meshStandardMaterial
        color={color}
        metalness={isSelected ? 0.6 : 0.2}
        roughness={isSelected ? 0.3 : 0.6}
        emissive={isSelected || isHovered ? "#c8a54d" : "#000000"}
        emissiveIntensity={emissiveIntensity}
        transparent={isDimmed}
        opacity={opacity}
      />

      {/* Floor edge highlight */}
      {(isHovered || isSelected) && (
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(width, height, depth)]} />
          <lineBasicMaterial color="#c8a54d" linewidth={1} />
        </lineSegments>
      )}

      {/* Floor number label — only visible on hover/select */}
      {(isHovered || isSelected) && (
        <mesh position={[width / 2 + 0.15, 0, 0]}>
          <planeGeometry args={[0.25, 0.15]} />
          <meshBasicMaterial color="#c8a54d" transparent opacity={0.9} />
        </mesh>
      )}
    </animated.mesh>
  );
}
