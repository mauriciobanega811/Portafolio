"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isFine, setIsFine] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 28, stiffness: 320, mass: 0.4 });
  const springY = useSpring(y, { damping: 28, stiffness: 320, mass: 0.4 });

  const rafRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setIsFine(mq.matches);
    const reduceMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotionMq.matches) return;

    if (!mq.matches) return;

    const handleMove = (e) => {
      x.set(e.clientX - 7);
      y.set(e.clientY - 7);
      if (!visible) setVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target.closest("a, button, [data-cursor-hover]");
      setHovering(Boolean(target));
    };

    // Canvas elements never fire native DOM hover for content drawn inside
    // them (e.g. a raycast-hovered building in the "La Cuadra" 3D scene), so
    // that scene dispatches this custom event on pointer over/out instead
    // of relying on CSS/DOM :hover.
    const handleCursorHoverEvent = (e) => {
      setHovering(Boolean(e.detail && e.detail.hovering));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    window.addEventListener("cursor:hover", handleCursorHoverEvent);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("cursor:hover", handleCursorHoverEvent);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!isFine) return null;

  return (
    <motion.div
      className="cursor-dot"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
      animate={{
        scale: hovering ? 2.6 : 1,
      }}
      transition={{ scale: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
    />
  );
}
