"use client";

import { useEffect } from "react";

export function AmbientEffects() {
  useEffect(() => {
    const aura = document.getElementById("aura");
    if (!aura) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Use requestAnimationFrame for performance
      requestAnimationFrame(() => {
        aura.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      });
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div className="ambient-glow"></div>
      <div id="aura" className="cursor-aura fixed top-0 left-0"></div>
    </>
  );
}
