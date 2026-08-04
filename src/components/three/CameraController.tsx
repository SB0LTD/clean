"use client";

import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface CameraControllerProps {
  selectedFloor: number | null;
}

export function CameraController({ selectedFloor }: CameraControllerProps) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const targetPosition = useRef(new THREE.Vector3(8, 6, 8));
  const targetLookAt = useRef(new THREE.Vector3(0, 3, 0));

  useEffect(() => {
    if (selectedFloor !== null) {
      // Zoom into the selected floor
      const floorY = (selectedFloor - 1) * 0.3 - 4 + 1;
      targetPosition.current.set(5, floorY + 1.5, 5);
      targetLookAt.current.set(0, floorY, 0);
    } else {
      // Default overview position
      targetPosition.current.set(8, 6, 8);
      targetLookAt.current.set(0, 3, 0);
    }
  }, [selectedFloor]);

  useFrame(() => {
    // Smooth camera interpolation
    camera.position.lerp(targetPosition.current, 0.03);

    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLookAt.current, 0.03);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      enableRotate={true}
      minDistance={4}
      maxDistance={15}
      minPolarAngle={Math.PI * 0.2}
      maxPolarAngle={Math.PI * 0.7}
      autoRotate={!selectedFloor}
      autoRotateSpeed={0.3}
      dampingFactor={0.05}
      enableDamping
    />
  );
}
