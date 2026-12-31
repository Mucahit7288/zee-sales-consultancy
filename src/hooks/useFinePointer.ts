"use client";

import { useEffect, useState } from "react";

/**
 * Safely detects devices with a hover-capable fine pointer (desktop mouse/trackpad).
 * Keeps cursor-reactive and magnetic effects disabled on touch/mobile devices.
 */
export function useFinePointer(): boolean {
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const query = window.matchMedia("(hover: hover) and (pointer: fine)");

    const update = () => {
      setIsFinePointer(query.matches);
    };

    update();
    query.addEventListener("change", update);

    return () => {
      query.removeEventListener("change", update);
    };
  }, []);

  return isFinePointer;
}
