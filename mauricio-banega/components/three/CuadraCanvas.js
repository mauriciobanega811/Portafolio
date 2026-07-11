"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { CameraControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "@/lib/projects";

// ------------------------------------------------------------------------
// Layout: five buildings in a gentle arc ("la cuadra"), each one a stop.
// Heights vary a little per building so the skyline reads as a real street
// rather than five identical boxes.
const SPACING = 3.4;
const HEIGHTS = [2.6, 3.6, 3.0, 4.0, 2.4];

function buildingPosition(i) {
  const mid = (PROJECTS.length - 1) / 2;
  const x = (i - mid) * SPACING;
  const z = -Math.abs(i - mid) * 0.5;
  return [x, 0, z];
}

const OVERVIEW_POSITION = [0, 5.4, 13];
const OVERVIEW_TARGET = [0, 1.4, 0];

// ------------------------------------------------------------------------
// Shared geometries + neutral materials, built once at module scope and
// reused across every building/prop instance instead of allocating five
// independent copies. Only the per-project accent trim gets a unique
// material — that's the one thing that has to differ between buildings.
const bodyGeometry = new THREE.BoxGeometry(1, 1, 1);
const roofGeometry = new THREE.ConeGeometry(1, 0.62, 4);
roofGeometry.rotateY(Math.PI / 4);
const trimGeometry = new THREE.BoxGeometry(1, 0.16, 0.06);
const groundGeometry = new THREE.PlaneGeometry(60, 40, 1, 1);
const sidewalkGeometry = new THREE.BoxGeometry(1, 0.08, 1.6);
const lampPostGeometry = new THREE.CylinderGeometry(0.04, 0.05, 2.2, 6);
const lampHeadGeometry = new THREE.SphereGeometry(0.14, 8, 8);
const treeTrunkGeometry = new THREE.CylinderGeometry(0.08, 0.1, 0.8, 6);
const treeTopGeometry = new THREE.ConeGeometry(0.55, 1.1, 7);

const bodyMaterial = new THREE.MeshStandardMaterial({
  color: "#c9c7bf",
  roughness: 0.85,
  metalness: 0.05,
});
const roofMaterial = new THREE.MeshStandardMaterial({
  color: "#141416",
  roughness: 0.7,
  metalness: 0.1,
});
const groundMaterial = new THREE.MeshStandardMaterial({ color: "#0d0d10", roughness: 1 });
const sidewalkMaterial = new THREE.MeshStandardMaterial({ color: "#232327", roughness: 0.9 });
const trunkMaterial = new THREE.MeshStandardMaterial({ color: "#3a2c22", roughness: 1 });
const foliageMaterial = new THREE.MeshStandardMaterial({ color: "#1d3a24", roughness: 0.9 });
const lampPostMaterial = new THREE.MeshStandardMaterial({
  color: "#1b1b1e",
  roughness: 0.6,
  metalness: 0.3,
});
const lampHeadMaterial = new THREE.MeshStandardMaterial({
  color: "#ff4d1c",
  emissive: "#ff4d1c",
  emissiveIntensity: 1.2,
});

// Cheap synthetic lighting rig — same discipline as HeroCanvas: no remote
// Environment/HDR, just a handful of analytic lights (a neutral key, a warm
// orange-red accent tint, and a cool fill) plus a soft hemisphere for
// ambient falloff, dressed with dark fog instead of an image-based env for
// depth cueing.
function Lights() {
  return (
    <>
      <hemisphereLight args={["#3a3a44", "#0a0a0c", 0.4]} />
      <ambientLight intensity={0.12} />
      <directionalLight position={[6, 8, 4]} intensity={0.9} color="#f2f1ed" />
      <pointLight position={[-6, 3, -3]} intensity={20} color="#ff4d1c" />
      <pointLight position={[0, 4, 9]} intensity={9} color="#5b6cff" />
    </>
  );
}

function Street() {
  const count = PROJECTS.length;
  const spanWidth = (count - 1) * SPACING + 3;
  const edge = ((count - 1) / 2) * SPACING;

  return (
    <>
      <mesh
        geometry={groundGeometry}
        material={groundMaterial}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.02, 0]}
      />
      <mesh
        geometry={sidewalkGeometry}
        material={sidewalkMaterial}
        scale={[spanWidth, 1, 1]}
        position={[0, 0.04, 1.4]}
      />

      {[-edge - 1.8, edge + 1.8].map((x) => (
        <group key={x} position={[x, 0, 1.8]}>
          <mesh geometry={lampPostGeometry} material={lampPostMaterial} position={[0, 1.1, 0]} />
          <mesh geometry={lampHeadGeometry} material={lampHeadMaterial} position={[0, 2.25, 0]} />
        </group>
      ))}

      {[-SPACING / 2, SPACING / 2].map((x) => (
        <group key={x} position={[x, 0, -1.4]}>
          <mesh geometry={treeTrunkGeometry} material={trunkMaterial} position={[0, 0.4, 0]} />
          <mesh geometry={treeTopGeometry} material={foliageMaterial} position={[0, 1.15, 0]} />
        </group>
      ))}
    </>
  );
}

function Building({ project, index, position, height, onSelect }) {
  const groupRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const trimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: project.accent,
        emissive: project.accent,
        emissiveIntensity: 0.7,
        roughness: 0.35,
        metalness: 0.15,
      }),
    [project.accent]
  );

  useEffect(() => () => trimMaterial.dispose(), [trimMaterial]);

  useFrame((_, delta) => {
    trimMaterial.emissiveIntensity = THREE.MathUtils.damp(
      trimMaterial.emissiveIntensity,
      hovered ? 1.7 : 0.7,
      6,
      delta
    );
    if (groupRef.current) {
      const targetScale = hovered ? 1.06 : 1;
      const s = groupRef.current.scale;
      s.x = THREE.MathUtils.damp(s.x, targetScale, 8, delta);
      s.y = THREE.MathUtils.damp(s.y, targetScale, 8, delta);
      s.z = THREE.MathUtils.damp(s.z, targetScale, 8, delta);
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    window.dispatchEvent(new CustomEvent("cursor:hover", { detail: { hovering: true } }));
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setHovered(false);
    window.dispatchEvent(new CustomEvent("cursor:hover", { detail: { hovering: false } }));
  };

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(index);
  };

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <mesh
        geometry={bodyGeometry}
        material={bodyMaterial}
        position={[0, height / 2, 0]}
        scale={[1.5, height, 1.5]}
      />
      <mesh
        geometry={roofGeometry}
        material={roofMaterial}
        position={[0, height + 0.31, 0]}
        scale={[1.15, 1, 1.15]}
      />
      <mesh
        geometry={trimGeometry}
        material={trimMaterial}
        position={[0, height * 0.6, 0.76]}
        scale={[1.35, 1, 1]}
      />
      <mesh
        geometry={trimGeometry}
        material={trimMaterial}
        position={[0, height * 0.32, 0.76]}
        scale={[1.35, 1, 1]}
      />

      {hovered && (
        <Html
          position={[0, height + 1.1, 0]}
          center
          transform
          sprite
          distanceFactor={8}
          occlude={false}
          style={{ pointerEvents: "none" }}
        >
          <div className="whitespace-nowrap border border-white/20 bg-bg/90 px-3 py-1 font-mono text-[11px] uppercase tracking-widest2 text-ink">
            {project.name}
          </div>
        </Html>
      )}
    </group>
  );
}

// Reacts to the externally-driven `activeIndex` (owned by the non-canvas
// wrapper, so the "volver" button outside the canvas can trigger the same
// camera transition as clicking a building inside it) by flying the shared
// CameraControls instance toward the selected building, or back to the
// overview position when nothing is selected.
function CameraDirector({ controlsRef, activeIndex }) {
  const didMount = useRef(false);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const animate = didMount.current;

    if (activeIndex === null) {
      controls.setLookAt(...OVERVIEW_POSITION, ...OVERVIEW_TARGET, animate);
    } else {
      const [bx, , bz] = buildingPosition(activeIndex);
      controls.setLookAt(bx, 3.2, bz + 6, bx, 1.6, bz, animate);
    }

    didMount.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      truckSpeed={0}
      dollySpeed={0.5}
      minDistance={7}
      maxDistance={19}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.15}
    />
  );
}

export default function CuadraCanvas({ activeIndex, onSelect, controlsRef }) {
  return (
    <Canvas
      // Capped DPR — same reasoning as HeroCanvas: full device pixel ratio
      // is not worth the extra fragment-shading cost for a small diorama.
      dpr={typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1.5) : 1}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 42, position: OVERVIEW_POSITION }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <fog attach="fog" args={["#0a0a0c", 9, 30]} />
      <Lights />
      <Street />
      {PROJECTS.map((project, i) => (
        <Building
          key={project.name}
          project={project}
          index={i}
          position={buildingPosition(i)}
          height={HEIGHTS[i]}
          onSelect={onSelect}
        />
      ))}
      {/* Click empty ground to deselect and fly back to the overview. */}
      <mesh
        geometry={groundGeometry}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.019, 0]}
        visible={false}
        onClick={() => onSelect(null)}
      />
      <CameraDirector controlsRef={controlsRef} activeIndex={activeIndex} />
    </Canvas>
  );
}
