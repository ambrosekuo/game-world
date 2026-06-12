"use client";

import { useEffect, useRef, useState } from "react";
import { runSceneDropSet } from "@/lib/sceneDropAnimation";
import { SCROLL_IMPACT_EVENT } from "@/lib/scrollImpact";
import "./GameHeroScene.css";
import "./ScrollImpact.css";

type SceneShellProps = {
  children: React.ReactNode;
};

export function SceneShell({ children }: SceneShellProps) {
  const sceneRef = useRef<HTMLElement>(null);
  const [impactKey, setImpactKey] = useState(0);

  useEffect(() => {
    const onImpact = () => setImpactKey((key) => key + 1);

    window.addEventListener(SCROLL_IMPACT_EVENT, onImpact);
    return () => window.removeEventListener(SCROLL_IMPACT_EVENT, onImpact);
  }, []);

  useEffect(() => {
    if (impactKey === 0) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const scene = sceneRef.current;
    if (!scene) {
      return;
    }

    const midground = scene.querySelector(".scene-drop--midground");
    const foreground = scene.querySelector(".scene-drop--foreground");
    if (
      !(midground instanceof HTMLElement) ||
      !(foreground instanceof HTMLElement)
    ) {
      return;
    }

    const landscape = document.querySelector(".landscape");
    const hero = document.querySelector(".landscape-hero");
    landscape?.classList.add("landscape--drop-impact");
    hero?.classList.add("landscape-hero--drop-impact");
    scene.classList.add("scene--drop-impact");

    const { midAnim, fgAnim } = runSceneDropSet(
      midground,
      foreground,
      scene.offsetHeight,
    );

    let cancelled = false;

    Promise.all([midAnim.finished, fgAnim.finished])
      .catch(() => undefined)
      .finally(() => {
        if (cancelled) {
          return;
        }

        midAnim.cancel();
        fgAnim.cancel();
        landscape?.classList.remove("landscape--drop-impact");
        hero?.classList.remove("landscape-hero--drop-impact");
        scene.classList.remove("scene--drop-impact");
      });

    return () => {
      cancelled = true;
      midAnim.cancel();
      fgAnim.cancel();
      landscape?.classList.remove("landscape--drop-impact");
      hero?.classList.remove("landscape-hero--drop-impact");
      scene.classList.remove("scene--drop-impact");
    };
  }, [impactKey]);

  return (
    <section ref={sceneRef} id="studio" className="scene">
      {children}
    </section>
  );
}
