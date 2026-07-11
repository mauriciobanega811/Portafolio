"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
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
            metalness={0.55}
            roughness={0.25}
            distort={0.22}
            speed={reduced ? 0 : 1.4}
            flatShading
          />
        </mesh>
      </Float>
    </group>
  );
}

// Cheap synthetic lighting rig standing in for the HDR Environment map that
// used to sit here. An `Environment` preset (`night`, an HDR file) was the
// single heaviest thing on this page: it fetches a remote .hdr asset and
// builds a PMREM reflection cubemap on load, then samples it every frame.
// For a small decorative object with envMapIntensity around 0.3 the visual
// payoff was marginal, so it's replaced with a handful of analytic lights —
// a bright key, a warm accent rim, a cool fill, and a soft hemisphere for
// ambient falloff — tuned to reproduce roughly the same look at a fraction
// of the GPU/network cost (no texture fetch, no reflection map at all).
function Lights() {
  return (
    <>
      <hemisphereLight args={["#3a3a44", "#0a0a0c", 0.35]} />
      <ambientLight intensity={0.1} />
      <pointLight position={[3.5, 2.5, 4.5]} intensity={42} color="#ffffff" />
      <pointLight position={[-4.5, -2.5, -2.5]} intensity={14} color="#ff4d1c" />
      <pointLight position={[-2, 3.5, -3.5]} intensity={8} color="#5b6cff" />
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
      // Capped at 1.5x instead of the device's real devicePixelRatio (often
      // 2-3 on modern laptops/phones): for a small decorative object the
      // extra fragment-shading cost of full-res DPR is not worth it.
      dpr={typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1.5) : 1}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 42, position: [0, 0, 7.4] }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Rig />
      <Lights />
      <CenterpieceObject reduced={reduced} />
    </Canvas>
  );
}
