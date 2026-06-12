export const SCENE_DROP_RATIO = 0.2;

const MIDGROUND_DROP_RATIO = 0.85;
export const FOREGROUND_DURATION_MS = 680;
export const DROP_SLAM_OFFSET = 0.2;
const MIDGROUND_DURATION_MS = 720;
const MIDGROUND_DELAY_MS = 50;

export function runSceneDropBounce(
  element: HTMLElement,
  dropPx: number,
  durationMs: number,
  delayMs = 0,
): Animation {
  const rebound = dropPx * 0.24;
  const settle = dropPx * 0.09;

  const animation = element.animate(
    [
      { transform: "translate3d(0, 0, 0)", easing: "cubic-bezier(0.4, 0, 1, 1)" },
      {
        transform: `translate3d(0, ${dropPx}px, 0)`,
        offset: 0.2,
        easing: "cubic-bezier(0.22, 1.2, 0.36, 1)",
      },
      {
        transform: `translate3d(0, ${-rebound}px, 0)`,
        offset: 0.4,
        easing: "cubic-bezier(0.34, 1.1, 0.48, 1)",
      },
      {
        transform: `translate3d(0, ${settle}px, 0)`,
        offset: 0.58,
        easing: "ease-out",
      },
      {
        transform: `translate3d(0, ${-settle * 0.35}px, 0)`,
        offset: 0.76,
        easing: "ease-out",
      },
      { transform: "translate3d(0, 0, 0)", easing: "ease-out" },
    ],
    {
      duration: durationMs,
      delay: delayMs,
      fill: "forwards",
    },
  );

  return animation;
}

export function midgroundDropDistance(dropPx: number): number {
  return dropPx * MIDGROUND_DROP_RATIO;
}

export function getSceneDropPx(sceneHeight: number): number {
  return sceneHeight * SCENE_DROP_RATIO;
}

export function runSceneDropSet(
  midground: HTMLElement,
  foreground: HTMLElement,
  sceneHeight: number,
): { midAnim: Animation; fgAnim: Animation } {
  const dropPx = getSceneDropPx(sceneHeight);

  const fgAnim = runSceneDropBounce(
    foreground,
    dropPx,
    FOREGROUND_DURATION_MS,
  );
  const midAnim = runSceneDropBounce(
    midground,
    midgroundDropDistance(dropPx),
    MIDGROUND_DURATION_MS,
    MIDGROUND_DELAY_MS,
  );

  return { midAnim, fgAnim };
}

export function getForegroundSlamDelayMs(): number {
  return Math.round(FOREGROUND_DURATION_MS * DROP_SLAM_OFFSET);
}
