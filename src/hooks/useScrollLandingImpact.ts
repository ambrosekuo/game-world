"use client";

import { useEffect, useRef, useState } from "react";
import { getForegroundSlamDelayMs } from "@/lib/sceneDropAnimation";
import { SCROLL_IMPACT_EVENT } from "@/lib/scrollImpact";

export function useScrollLandingImpact(playbackMs: number) {
  const [playKey, setPlayKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const slamTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearTimers = () => {
      if (slamTimerRef.current !== null) {
        window.clearTimeout(slamTimerRef.current);
        slamTimerRef.current = null;
      }
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const onImpact = () => {
      clearTimers();

      slamTimerRef.current = window.setTimeout(() => {
        setPlayKey((key) => key + 1);
        setIsPlaying(true);

        hideTimerRef.current = window.setTimeout(() => {
          setIsPlaying(false);
        }, playbackMs);
      }, getForegroundSlamDelayMs());
    };

    window.addEventListener(SCROLL_IMPACT_EVENT, onImpact);
    return () => {
      window.removeEventListener(SCROLL_IMPACT_EVENT, onImpact);
      clearTimers();
    };
  }, [playbackMs]);

  return { playKey, isPlaying };
}
