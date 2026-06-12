const GRID_3X4 = { rows: 3, columns: 4, frameCount: 12 } as const;

export type TreeAnimation = {
  id: string;
  label: string;
  src: string;
  rows: number;
  columns: number;
  frameCount: number;
  fps: number;
  chromaKey: boolean;
  loop: boolean;
  playOnHover?: boolean;
  idleFrame?: number;
};

export type TreeType = "default" | "apple";

export const TREE_HOVER: TreeAnimation = {
  id: "hover",
  label: "Hover",
  src: "/images/tree-spritesheet.png",
  rows: 4,
  columns: 4,
  frameCount: 15,
  fps: 10,
  chromaKey: true,
  loop: true,
  playOnHover: true,
  idleFrame: 0,
};

export const TREE_APPLE: TreeAnimation = {
  id: "apple",
  label: "Apple",
  src: "/images/tree-apple-spritesheet.png",
  ...GRID_3X4,
  fps: 10,
  chromaKey: false,
  loop: false,
  playOnHover: true,
  idleFrame: 0,
};

export const TREE_LANDING: TreeAnimation = {
  id: "landing",
  label: "Landing",
  src: "/images/tree-landing-spritesheet.png",
  ...GRID_3X4,
  fps: 14,
  chromaKey: true,
  loop: false,
  idleFrame: 0,
};

export const TREE_ANIMATIONS: TreeAnimation[] = [
  TREE_HOVER,
  TREE_APPLE,
  TREE_LANDING,
];

export const TREE_LANDING_PLAYBACK_MS = Math.ceil(
  (TREE_LANDING.frameCount / TREE_LANDING.fps) * 1000,
);

export function getTreeHoverAnimation(type: TreeType = "default"): TreeAnimation {
  return type === "apple" ? TREE_APPLE : TREE_HOVER;
}

export function getTreeAnimation(id: string): TreeAnimation {
  return TREE_ANIMATIONS.find((animation) => animation.id === id) ?? TREE_HOVER;
}
