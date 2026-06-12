"use client";

import { GRASS_DUST_PLAYBACK_MS } from "@/lib/grassDustAnimation";
import { useScrollLandingImpact } from "@/hooks/useScrollLandingImpact";

export { GRASS_DUST_PLAYBACK_MS };

export function useGrassDustImpact() {
  return useScrollLandingImpact(GRASS_DUST_PLAYBACK_MS);
}
