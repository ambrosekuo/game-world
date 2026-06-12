"use client";

import { Spritesheet } from "@/components/Spritesheet";
import { assetUrl } from "@/lib/assets";
import {
  GRASS_DUST_COLUMNS,
  GRASS_DUST_FRAME_COUNT,
  GRASS_DUST_FPS,
  GRASS_DUST_ROWS,
  GRASS_DUST_SPRITE,
} from "@/lib/grassDustAnimation";
import "./ForegroundDust.css";

type ForegroundDustProps = {
  playKey: number;
  isPlaying: boolean;
};

export function ForegroundDust({ playKey, isPlaying }: ForegroundDustProps) {
  if (!isPlaying || playKey === 0) {
    return null;
  }

  return (
    <div className="foreground-dust-layer" aria-hidden>
      <Spritesheet
        src={assetUrl(GRASS_DUST_SPRITE)}
        rows={GRASS_DUST_ROWS}
        columns={GRASS_DUST_COLUMNS}
        frameCount={GRASS_DUST_FRAME_COUNT}
        fps={GRASS_DUST_FPS}
        autoPlay={false}
        loop={false}
        chromaKey
        playToken={playKey}
        className="foreground-dust-stretch"
        alt=""
      />
    </div>
  );
}
