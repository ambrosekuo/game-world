export const GRASS_DUST_SPRITE = "/images/dust-explosion-spritesheet.png";
export const GRASS_DUST_ROWS = 3;
export const GRASS_DUST_COLUMNS = 4;
export const GRASS_DUST_FRAME_COUNT = 12;
export const GRASS_DUST_FPS = 18;

export const GRASS_DUST_PLAYBACK_MS = Math.ceil(
  (GRASS_DUST_FRAME_COUNT / GRASS_DUST_FPS) * 1000,
);
