export type NavBirdAnimation = {
  id: string;
  label: string;
  src: string;
  rows: number;
  columns: number;
  frameCount: number;
  fps: number;
  chromaKey: boolean;
  /** Frame shown when animation is paused (idle state). */
  idleFrame?: number;
};

const GRID_3X4 = { rows: 3, columns: 4, frameCount: 12 } as const;

export const NAV_BIRD_IDLE: NavBirdAnimation = {
  id: "idle",
  label: "Idle",
  src: "/images/nav-bird-spritesheet.png",
  ...GRID_3X4,
  frameCount: 10,
  fps: 14,
  chromaKey: true,
  idleFrame: 0,
};

export const NAV_BIRD_FLAP: NavBirdAnimation = {
  id: "flap",
  label: "Flap",
  src: "/images/nav-bird-spritesheet.png",
  ...GRID_3X4,
  frameCount: 10,
  fps: 14,
  chromaKey: true,
  idleFrame: 0,
};

export const NAV_BIRD_DANCES: NavBirdAnimation[] = [
  {
    id: "dance",
    label: "Dance",
    src: "/images/bird-dance.png",
    ...GRID_3X4,
    fps: 10,
    chromaKey: false,
  },
  {
    id: "hop-dance",
    label: "Hop dance",
    src: "/images/bird-hop-dance.png",
    ...GRID_3X4,
    fps: 10,
    chromaKey: false,
  },
  {
    id: "hop-dance-2",
    label: "Hop dance 2",
    src: "/images/bird-hop-dance-2.png",
    ...GRID_3X4,
    fps: 10,
    chromaKey: false,
  },
  {
    id: "left-right-dance",
    label: "Left-right dance",
    src: "/images/bird-left-right-dance.png",
    ...GRID_3X4,
    fps: 10,
    chromaKey: false,
  },
];

export const NAV_BIRD_ANIMATIONS: NavBirdAnimation[] = [
  NAV_BIRD_IDLE,
  NAV_BIRD_FLAP,
  ...NAV_BIRD_DANCES,
];

/** Animations available in the bird test picker (excludes idle). */
export const NAV_BIRD_PICKER_ANIMATIONS: NavBirdAnimation[] = [
  NAV_BIRD_FLAP,
  ...NAV_BIRD_DANCES,
];

export function getNavBirdAnimation(id: string): NavBirdAnimation {
  return (
    NAV_BIRD_ANIMATIONS.find((animation) => animation.id === id) ??
    NAV_BIRD_FLAP
  );
}
