"use client";

import { useEffect } from "react";
import { cancelActiveSmoothScroll, smoothScrollToId } from "@/lib/smoothScroll";

/**
 * Intercepts all in-page anchor clicks (`#section` or `/#section`) on the
 * home route so buttons, navbar links, logos, quick docks, and footer links
 * all glide smoothly instead of teleporting instantly.
 */
export function SmoothScrollProvider() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      let hashId = "";
      if (rawHref.startsWith("#")) {
        hashId = rawHref.slice(1);
      } else if (rawHref.startsWith("/#")) {
        const isHome =
          window.location.pathname === "/" ||
          window.location.pathname === "/index.html";
        if (!isHome) return;
        hashId = rawHref.slice(2);
      } else {
        return;
      }

      if (!hashId) return;
      if (hashId !== "top" && !document.getElementById(hashId)) return;

      e.preventDefault();

      // If a full-screen mobile menu is currently locking body scroll, let it release first.
      if (document.body.style.overflow === "hidden") {
        document.body.style.overflow = "";
        window.setTimeout(() => {
          smoothScrollToId(hashId);
        }, 80);
        return;
      }

      smoothScrollToId(hashId);
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      cancelActiveSmoothScroll();
    };
  }, []);

  return null;
}
