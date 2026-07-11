"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import MagneticLink from "@/components/MagneticLink";
import CuadraFallbackList from "@/components/CuadraFallbackList";
import SceneErrorBoundary from "@/components/three/ErrorBoundary";
import { supportsWebGL } from "@/components/three/webgl-support";
import { PROJECTS } from "@/lib/projects";

const CuadraCanvas = dynamic(() => import("@/components/three/CuadraCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <p className="font-mono text-xs uppercase tracking-widest2 text-muted">
        Cargando la cuadra…
      </p>
    </div>
  ),
});

/**
 * "La Cuadra" — replaces the old static project-cards grid with a small
 * stylized 3D street: one building per project, colored with that
 * project's own accent. Drag to orbit, hover a building for its name,
 * click to fly the camera in and open the case-study panel below.
 *
 * Robustness: WebGL support and `prefers-reduced-motion` are only knowable
 * client-side, so the component renders the plain-HTML fallback list by
 * default and only swaps in the 3D scene once both checks resolve in its
 * favor — mirroring HeroScene's canRender pattern. If WebGL is missing, if
 * reduced motion is requested, or if the scene throws during render (caught
 * by the same SceneErrorBoundary the hero uses), the fallback list is the
 * sole content shown, and it already carries full demo/code links.
 */
export default function Cuadra() {
  const [canRender, setCanRender] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    setCanRender(supportsWebGL());
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const show3D = canRender === true && reducedMotion === false;
  const active = activeIndex !== null ? PROJECTS[activeIndex] : null;

  return (
    <section id="trabajo" className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest2 text-muted">01 — Trabajo</p>
        <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight text-ink md:text-5xl">
          Cinco sitios, cinco negocios distintos
        </h2>
      </Reveal>

      {show3D ? (
        <>
          <Reveal delay={0.1}>
            <div className="relative mt-16 h-[480px] w-full overflow-hidden border border-white/[0.08] md:h-[620px]">
              <SceneErrorBoundary fallback={<CuadraFallbackList variant="primary" />}>
                <CuadraCanvas
                  activeIndex={activeIndex}
                  onSelect={setActiveIndex}
                  controlsRef={controlsRef}
                />
              </SceneErrorBoundary>

              <p className="pointer-events-none absolute left-6 top-6 font-mono text-[11px] uppercase tracking-widest2 text-muted">
                Arrastrá para recorrer la cuadra
              </p>

              <AnimatePresence>
                {active && (
                  <motion.div
                    key={active.name}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 24 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-4 bottom-4 border border-white/10 bg-bg/90 p-6 backdrop-blur md:inset-auto md:bottom-6 md:right-6 md:w-[420px] md:p-8"
                  >
                    <button
                      type="button"
                      data-cursor-hover
                      onClick={() => setActiveIndex(null)}
                      className="font-mono text-[11px] uppercase tracking-widest2 text-muted transition-colors duration-300 hover:text-ink"
                    >
                      ← Volver a la cuadra
                    </button>

                    <div className="mt-4 flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl font-medium text-ink">
                        {active.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="mt-1 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: active.accent }}
                      />
                    </div>
                    <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                      {active.desc}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {active.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-white/[0.12] px-3 py-1 font-mono text-[11px] uppercase tracking-widest2 text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center gap-6 font-mono text-xs uppercase tracking-widest2">
                      <MagneticLink
                        href={active.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink transition-colors duration-300 hover:text-accent"
                      >
                        Ver demo →
                      </MagneticLink>
                      <MagneticLink
                        href={active.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted transition-colors duration-300 hover:text-ink"
                      >
                        Ver código →
                      </MagneticLink>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <CuadraFallbackList variant="compact" />
        </>
      ) : (
        <CuadraFallbackList variant="primary" />
      )}
    </section>
  );
}
