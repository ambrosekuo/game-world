"use client";

import { useState } from "react";
import { ChiselIcon } from "@/components/ChiselIcon";
import { assetUrl } from "@/lib/assets";
import "./ForegroundRocks.css";

const ZONE_COUNT = 9;
const CENTER_ZONE_INDEX = 4;

const ROCK_WALL = "/images/rock-wall.png";
const ROCK_WALL_FLAT_OLD = "/images/rock-wall-flat-old.png";

export function ForegroundRocks() {
  const [isHovering, setIsHovering] = useState(false);
  const [isCenterRevealed, setIsCenterRevealed] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  return (
    <div
      className="foreground-rocks"
      style={{
        backgroundImage: `url(${assetUrl(ROCK_WALL)})`,
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={(event) => {
        setCursor({ x: event.clientX, y: event.clientY });
      }}
    >
      <div
        className={`foreground-rocks-center-cell${isCenterRevealed ? " foreground-rocks-center-cell--revealed" : ""}`}
        style={{
          backgroundImage: `url(${assetUrl(ROCK_WALL_FLAT_OLD)})`,
        }}
        aria-hidden
      />

      <div className="foreground-rocks-zones" aria-hidden>
        {Array.from({ length: ZONE_COUNT }, (_, index) => {
          const isCenter = index === CENTER_ZONE_INDEX;

          return (
            <div
              key={index}
              className={`foreground-rocks-zone${isCenter ? " foreground-rocks-zone--center" : ""}`}
              onClick={
                isCenter && !isCenterRevealed
                  ? () => setIsCenterRevealed(true)
                  : undefined
              }
            />
          );
        })}
      </div>

      {isHovering ? (
        <span
          className="foreground-rocks-chisel"
          style={{ left: cursor.x, top: cursor.y }}
          aria-hidden
        >
          <ChiselIcon className="foreground-rocks-chisel-icon" />
        </span>
      ) : null}
    </div>
  );
}
