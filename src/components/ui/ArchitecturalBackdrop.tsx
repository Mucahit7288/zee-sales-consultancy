"use client";

import React, { useEffect, useState } from "react";
import { useFinePointer } from "@/hooks/useFinePointer";

interface ArchitecturalBackdropProps {
  tone?: "light" | "dark";
  containerRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Subtle hairline architectural grid with a calm pointer-reactive wash
 * rendered ONLY on fine-pointer desktop devices.
 */
export function ArchitecturalBackdrop({
  tone = "light",
  containerRef,
}: ArchitecturalBackdropProps) {
  const isFinePointer = useFinePointer();
  const [pos, setPos] = useState({ x: 65, y: 35, active: false });

  useEffect(() => {
    if (!isFinePointer || !containerRef?.current) return;
    const node = containerRef.current;

    const handleMove = (e: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setPos({ x, y, active: true });
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, active: false }));
    };

    node.addEventListener("pointermove", handleMove);
    node.addEventListener("pointerleave", handleLeave);

    return () => {
      node.removeEventListener("pointermove", handleMove);
      node.removeEventListener("pointerleave", handleLeave);
    };
  }, [isFinePointer, containerRef]);

  const isDark = tone === "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Hairline architectural grid */}
      <div
        className={`absolute inset-0 ${
          isDark ? "architectural-grid-dark" : "architectural-grid"
        }`}
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />

      {/* Desktop-only subtle azure ambient wash following pointer */}
      {isFinePointer && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: pos.active ? 1 : 0.45,
            background: isDark
              ? `radial-gradient(520px circle at ${pos.x}% ${pos.y}%, rgba(56, 189, 248, 0.11), transparent 70%)`
              : `radial-gradient(560px circle at ${pos.x}% ${pos.y}%, rgba(0, 119, 182, 0.065), transparent 68%)`,
          }}
        />
      )}

      {/* Subtle architectural edge rule */}
      <div
        className={`absolute inset-x-0 bottom-0 h-px ${
          isDark ? "bg-obsidian-line" : "bg-line"
        }`}
      />
    </div>
  );
}
