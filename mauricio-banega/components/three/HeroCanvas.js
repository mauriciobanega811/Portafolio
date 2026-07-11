"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function ReducedMotionCheck() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function CenterpieceObject({ reduced }) {
  const meshRef = useRef(null);
  const groupRef = useRef(null);
  const target = useMemo(() => new THREE.Vector2(0, 0), []);

  useFrame((state, delta) => {
    const { pointer } = state;
    // Lerp a target vector toward the current pointer so the tilt feels
    // damped and organic rather than snapping straight to the cursor.
    target.x = THREE.MathUtils.lerp(target.x, pointer.x, 0.03);
    target.y = THREE.MathUtils.lerp(target.y, pointer.y, 0.03);

    if (groupRef.current) {
      groupRef.current.rotation.y = target.x * 0.4;
      groupRef.current.rotation.x = -target.y * 0.3;
    }

    if (meshRef.current && !reduced) {
      meshRef.current.rotation.x += delta * 0.08;
      meshRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reduced ? 0 : 1.4}
        rotationIntensity={reduced ? 0 : 0.5}
        floatIntensity={reduced ? 0 : 0.9}
      >
        <mesh ref={meshRef} scale={1.65}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#202024"
            emissive="#ff4d1c"
            emissiveIntensity={0.045}
            envMapIntensity={0.3}
            metalness={0.72}
            roughness={0.3}
            distort={0.22}
            speed={reduced ? 0 : 1.4}
            flatShading
          />
        </mesh>
      </Float>
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[3.5, 2.5, 4.5]} intensity={42} color="#ffffff" />
      <pointLight position={[-4.5, -2.5, -2.5]} intensity={11} color="#ff4d1c" />
      <pointLight position={[-2, 3.5, -3.5]} intensity={6} color="#5b6cff" />
    </>
  );
}

function Rig() {
  const { camera } = useThree();
  camera.position.set(0, 0, 7.4);
  return null;
}

export default function HeroCanvas() {
  const reduced = ReducedMotionCheck();

  return (
    <Canvas
      dpr={typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 42, position: [0, 0, 7.4] }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Rig />
      <Lights />
      <Suspense fallback={null}>
        <CenterpieceObject reduced={reduced} />
        <Environment preset="night" background={false} />
      </Suspense>
    </Canvas>
  );
}
