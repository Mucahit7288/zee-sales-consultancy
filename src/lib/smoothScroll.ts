let activeRafId: number | null = null;
let attachTimerId: number | null = null;
let cleanupListeners: (() => void) | null = null;

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function getMaxScrollY(): number {
  if (typeof document === "undefined") return 0;
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
}

function clampY(y: number): number {
  return Math.max(0, Math.min(getMaxScrollY(), Math.round(y)));
}

/**
 * Immediately stops any running smooth-glide scroll animation.
 */
export function cancelActiveSmoothScroll(): void {
  if (attachTimerId !== null) {
    window.cancelAnimationFrame(attachTimerId);
    attachTimerId = null;
  }
  if (activeRafId !== null) {
    window.cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
  if (cleanupListeners) {
    cleanupListeners();
    cleanupListeners = null;
  }
}

/**
 * Glides smoothly to an absolute vertical scroll position using a 60fps
 * requestAnimationFrame loop with quartic ease-in-out.
 * Always runs for explicit user-initiated navigation clicks (e.g. CTAs, nav links).
 */
export function smoothScrollToY(targetY: number, durationMs?: number): void {
  if (typeof window === "undefined") return;

  cancelActiveSmoothScroll();

  const startY = window.scrollY;
  const clampedTargetY = clampY(targetY);
  const deltaY = clampedTargetY - startY;
  const distance = Math.abs(deltaY);

  if (distance < 2) return;

  const duration =
    durationMs ??
    Math.min(1350, Math.max(750, Math.round(620 + distance * 0.24)));

  // Attach user-interrupt listeners on the next animation frame so the initiating
  // click/pointer event can never cancel the glide it just started.
  attachTimerId = window.requestAnimationFrame(() => {
    attachTimerId = null;
    if (activeRafId === null) return;

    const onUserInterrupt = () => cancelActiveSmoothScroll();
    const onKeyInterrupt = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === "PageUp" ||
        e.key === "PageDown" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        cancelActiveSmoothScroll();
      }
    };

    window.addEventListener("wheel", onUserInterrupt, { passive: true });
    window.addEventListener("touchstart", onUserInterrupt, { passive: true });
    window.addEventListener("pointerdown", onUserInterrupt, { passive: true });
    window.addEventListener("keydown", onKeyInterrupt);

    cleanupListeners = () => {
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onUserInterrupt);
      window.removeEventListener("pointerdown", onUserInterrupt);
      window.removeEventListener("keydown", onKeyInterrupt);
    };
  });

  const startTime = performance.now();

  const tick = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutQuart(progress);
    const currentY = startY + deltaY * eased;

    window.scrollTo({ top: currentY, behavior: "instant" });

    if (progress < 1) {
      activeRafId = window.requestAnimationFrame(tick);
    } else {
      window.scrollTo({ top: clampedTargetY, behavior: "instant" });
      cancelActiveSmoothScroll();
    }
  };

  activeRafId = window.requestAnimationFrame(tick);
}

export interface ScrollToElementOptions {
  offset?: number;
  block?: "start" | "center";
  durationMs?: number;
}

/**
 * Glides smoothly to a DOM element, respecting the sticky navbar height
 * or centering it vertically inside the viewport.
 */
export function smoothScrollToElement(
  el: HTMLElement,
  options: ScrollToElementOptions = {}
): void {
  if (typeof window === "undefined") return;

  const { offset = 76, block = "start", durationMs } = options;
  const rect = el.getBoundingClientRect();
  const absoluteTop = rect.top + window.scrollY;

  const targetY =
    block === "center"
      ? absoluteTop - (window.innerHeight - rect.height) / 2
      : absoluteTop - offset;

  smoothScrollToY(targetY, durationMs);
}

export interface ScrollToIdOptions {
  offset?: number;
  durationMs?: number;
  updateHash?: boolean;
}

/**
 * Glides smoothly to a section ID (or `#top` for y = 0).
 */
export function smoothScrollToId(
  id: string,
  options: ScrollToIdOptions = {}
): void {
  if (typeof window === "undefined") return;

  const cleanId = id.replace(/^#/, "");
  const { offset = 76, durationMs, updateHash = true } = options;

  if (!cleanId || cleanId === "top") {
    smoothScrollToY(0, durationMs);
    if (updateHash) {
      window.history.pushState(null, "", "#top");
    }
    return;
  }

  const target = document.getElementById(cleanId);
  if (!target) return;

  smoothScrollToElement(target, { offset, block: "start", durationMs });
  if (updateHash) {
    window.history.pushState(null, "", `#${cleanId}`);
  }
}
