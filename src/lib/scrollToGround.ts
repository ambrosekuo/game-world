import { triggerScrollImpact } from "@/lib/scrollImpact";

const CRUISE_DISTANCE = 0.84;
const LANDING_DISTANCE = 0.16;
const LANDING_SPEED_MULT = 8;

/** Wall-clock share for cruise vs fast landing, from distance ÷ speed. */
const CRUISE_TIME =
  CRUISE_DISTANCE /
  (CRUISE_DISTANCE + LANDING_DISTANCE / LANDING_SPEED_MULT);

function fallToGroundEase(t: number): number {
  if (t < CRUISE_TIME) {
    return (t / CRUISE_TIME) * CRUISE_DISTANCE;
  }

  const local = (t - CRUISE_TIME) / (1 - CRUISE_TIME);
  return CRUISE_DISTANCE + local * LANDING_DISTANCE;
}

export function scrollToGround(
  onFrame?: () => void,
): { cancel: () => void } {
  const startY = window.scrollY;
  if (startY <= 0) {
    return { cancel: () => {} };
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, 0);
    return { cancel: () => {} };
  }

  const duration = Math.min(720, Math.max(280, Math.sqrt(startY) * 18));
  let startTime: number | null = null;
  let impactTriggered = false;
  let rafId = 0;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;

    const elapsed = timestamp - startTime;
    const t = Math.min(elapsed / duration, 1);

    if (!impactTriggered && t >= CRUISE_TIME) {
      impactTriggered = true;
      triggerScrollImpact();
    }

    const eased = fallToGroundEase(t);

    window.scrollTo(0, Math.round(startY * (1 - eased)));
    onFrame?.();

    if (t < 1) {
      rafId = requestAnimationFrame(step);
    }
  };

  rafId = requestAnimationFrame(step);

  return {
    cancel: () => cancelAnimationFrame(rafId),
  };
}
