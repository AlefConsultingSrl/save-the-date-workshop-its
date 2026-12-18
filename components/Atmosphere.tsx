"use client";

import { useEffect } from "react";

export function Atmosphere() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastY = Number.NaN;

    function update() {
      const shift = reduceMotion.matches ? 0 : window.scrollY * 0.42;
      root.style.setProperty("--scroll-shift", `${shift}px`);
    }

    function tick() {
      if (window.scrollY !== lastY) {
        lastY = window.scrollY;
        update();
      }
      frame = window.requestAnimationFrame(tick);
    }

    update();
    frame = window.requestAnimationFrame(tick);
    reduceMotion.addEventListener("change", update);

    return () => {
      window.cancelAnimationFrame(frame);
      reduceMotion.removeEventListener("change", update);
      root.style.removeProperty("--scroll-shift");
    };
  }, []);

  return <div className="atmosphere" aria-hidden="true" />;
}
