"use client";

import dynamic from "next/dynamic";
import React from "react";

const DynamicEssexMap = dynamic(
  () => import("@/components/sections/EssexMap").then((mod) => mod.EssexMap),
  {
    ssr: false,
    loading: () => (
      <div
        aria-label="Loading office map"
        className="flex h-[290px] w-full items-center justify-center bg-paper-muted sm:h-[320px]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          Loading Canvey Island map…
        </span>
      </div>
    ),
  }
);

export function EssexMapWrapper() {
  return <DynamicEssexMap />;
}
