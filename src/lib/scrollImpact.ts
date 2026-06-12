export const SCROLL_IMPACT_EVENT = "scroll-ground-impact";

export function triggerScrollImpact(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  window.dispatchEvent(new CustomEvent(SCROLL_IMPACT_EVENT));
}
