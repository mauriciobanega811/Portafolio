"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import SceneErrorBoundary from "./ErrorBoundary";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <StaticFallback />,
});

// Static, gradient-free wireframe placeholder shown while the three.js
// chunk streams in, and permanently if WebGL is unavailable. Deliberately
// not a blurred gradient blob — a thin wireframe icosahedron sketch that
// echoes the real 3D object's silhouette.
function StaticFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 300 300"
        className="h-[70%] w-[70%] max-w-[420px] opacity-70"
        aria-hidden="true"
      >
        <g fill="none" stroke="#ff4d1c" strokeWidth="0.6" strokeOpacity="0.55">
          <polygon points="150,20 260,90 260,210 150,280 40,210 40,90" />
          <polygon points="150,20 150,280" />
          <polygon points="40,90 260,210" />
          <polygon points="260,90 40,210" />
          <polygon points="150,20 260,90" />
          <polygon points="150,20 40,90" />
          <polygon points="150,280 260,210" />
          <polygon points="150,280 40,210" />
        </g>
      </svg>
    </div>
  );
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch (e) {
    return false;
  }
}

export default function HeroScene() {
  const [canRender, setCanRender] = useState(null);

  useEffect(() => {
    setCanRender(supportsWebGL());
  }, []);

  if (canRender === false) {
    return <StaticFallback />;
  }

  return (
    <SceneErrorBoundary fallback={<StaticFallback />}>
      {canRender ? <HeroCanvas /> : <StaticFallback />}
    </SceneErrorBoundary>
  );
}
