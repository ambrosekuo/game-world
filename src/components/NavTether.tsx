"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./NavTether.css";

const FLY_IN_MS = 1400;
const BREAK_AT = 0.58;
const BREAK_MS = 650;

type NavTetherProps = {
  containerRef: React.RefObject<HTMLElement | null>;
  birdRef: React.RefObject<HTMLElement | null>;
  listRef: React.RefObject<HTMLElement | null>;
  toggleRef: React.RefObject<HTMLElement | null>;
  isFlying: boolean;
  isBroken: boolean;
};

type Point = { x: number; y: number };

type Curve = {
  start: Point;
  control: Point;
  end: Point;
};

type TetherSnapshot = {
  fullPath: string;
  birdPath: string;
  navPath: string;
  breakPoint: Point;
  viewBox: string;
};

function easeOutBack(t: number): number {
  const c1 = 1.2;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpPoint(a: Point, b: Point, t: number): Point {
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

function splitQuadratic(curve: Curve, t: number): { bird: Curve; nav: Curve } {
  const p01 = lerpPoint(curve.start, curve.control, t);
  const p12 = lerpPoint(curve.control, curve.end, t);
  const mid = lerpPoint(p01, p12, t);

  return {
    bird: { start: curve.start, control: p01, end: mid },
    nav: { start: mid, control: p12, end: curve.end },
  };
}

function curveToPath({ start, control, end }: Curve): string {
  return `M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`;
}

function buildSnapshot(
  containerRect: DOMRect,
  birdRect: DOMRect,
  anchorRect: DOMRect,
  sag: number,
): TetherSnapshot {
  const start: Point = {
    x: birdRect.left - containerRect.left + birdRect.width * 0.5,
    y: birdRect.top - containerRect.top + birdRect.height * 0.44,
  };
  const end: Point = {
    x: anchorRect.left - containerRect.left + 2,
    y: anchorRect.top - containerRect.top + anchorRect.height * 0.5,
  };
  const control: Point = {
    x: (start.x + end.x) / 2,
    y: (start.y + end.y) / 2 + sag,
  };

  const curve: Curve = { start, control, end };
  const { bird: birdCurve, nav: navCurve } = splitQuadratic(curve, BREAK_AT);

  return {
    fullPath: curveToPath(curve),
    birdPath: curveToPath(birdCurve),
    navPath: curveToPath(navCurve),
    breakPoint: birdCurve.end,
    viewBox: `0 0 ${containerRect.width} ${containerRect.height}`,
  };
}

export function NavTether({
  containerRef,
  birdRef,
  listRef,
  toggleRef,
  isFlying,
  isBroken,
}: NavTetherProps) {
  const snapshotRef = useRef<TetherSnapshot | null>(null);
  const [snapshot, setSnapshot] = useState<TetherSnapshot | null>(null);
  const [progress, setProgress] = useState(0);
  const [isGone, setIsGone] = useState(false);

  const getAnchor = useCallback((): HTMLElement | null => {
    const isMobile = window.matchMedia("(max-width: 720px)").matches;
    if (isMobile) return toggleRef.current;
    return listRef.current;
  }, [listRef, toggleRef]);

  const measureSnapshot = useCallback(
    (sag: number): TetherSnapshot | null => {
      const container = containerRef.current;
      const bird = birdRef.current;
      const anchor = getAnchor();
      if (!container || !bird || !anchor) return null;

      return buildSnapshot(
        container.getBoundingClientRect(),
        bird.getBoundingClientRect(),
        anchor.getBoundingClientRect(),
        sag,
      );
    },
    [birdRef, containerRef, getAnchor],
  );

  const updatePath = useCallback(() => {
    if (isBroken && snapshotRef.current) return;

    const eased = easeOutBack(Math.min(progress, 1));
    const sag = Math.max(-2, 16 * (1 - eased));
    const next = measureSnapshot(sag);
    if (!next) return;

    setSnapshot(next);
  }, [isBroken, measureSnapshot, progress]);

  useEffect(() => {
    if (!isFlying) {
      setProgress(1);
      return;
    }

    setProgress(0);
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / FLY_IN_MS, 1);
      setProgress(t);
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isFlying]);

  useEffect(() => {
    if (!isBroken) {
      snapshotRef.current = null;
      setIsGone(false);
      return;
    }

    const timeout = window.setTimeout(() => setIsGone(true), BREAK_MS);
    return () => window.clearTimeout(timeout);
  }, [isBroken]);

  useEffect(() => {
    if (!isBroken) updatePath();
  }, [updatePath, progress, isBroken]);

  useEffect(() => {
    if (isBroken) return;

    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(updatePath);
    observer.observe(container);
    if (birdRef.current) observer.observe(birdRef.current);

    const anchor = getAnchor();
    if (anchor) observer.observe(anchor);

    window.addEventListener("resize", updatePath);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [birdRef, containerRef, getAnchor, isBroken, updatePath]);

  if (isGone || !snapshot) return null;

  const tetherClass = [
    "nav-tether",
    isFlying ? "nav-tether--flying" : "",
    isBroken ? "nav-tether--broken" : "nav-tether--landed",
  ]
    .filter(Boolean)
    .join(" ");

  const { fullPath, birdPath, navPath, breakPoint, viewBox } = snapshot;

  return (
    <svg
      className={tetherClass}
      viewBox={viewBox}
      preserveAspectRatio="none"
      style={
        isBroken
          ? ({
              "--break-x": breakPoint.x,
              "--break-y": breakPoint.y,
            } as React.CSSProperties)
          : undefined
      }
      aria-hidden
    >
      {isBroken ? (
        <>
          <path className="nav-tether-line nav-tether-line--bird" d={birdPath} />
          <path className="nav-tether-line nav-tether-line--nav" d={navPath} />
          <circle
            className="nav-tether-spark"
            cx={breakPoint.x}
            cy={breakPoint.y}
            r="2.5"
          />
        </>
      ) : (
        <path className="nav-tether-line" d={fullPath} />
      )}
    </svg>
  );
}
