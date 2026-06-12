"use client";

import { forwardRef, useEffect, useState } from "react";
import { Spritesheet } from "@/components/Spritesheet";
import { assetUrl } from "@/lib/assets";
import {
  getNavBirdAnimation,
  NAV_BIRD_FLAP,
  NAV_BIRD_IDLE,
  NAV_BIRD_PICKER_ANIMATIONS,
  type NavBirdAnimation,
} from "@/lib/navBirdAnimations";
import "./NavBird.css";

type NavBirdProps = {
  entranceActive?: boolean;
};

export const NavBird = forwardRef<HTMLDivElement, NavBirdProps>(function NavBird(
  { entranceActive = false },
  ref,
) {
  const [animationId, setAnimationId] = useState(NAV_BIRD_IDLE.id);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (entranceActive) return;
    setAnimationId(NAV_BIRD_IDLE.id);
    setIsPlaying(false);
  }, [entranceActive]);

  const activeConfig: NavBirdAnimation = entranceActive
    ? NAV_BIRD_FLAP
    : animationId === NAV_BIRD_IDLE.id
      ? NAV_BIRD_IDLE
      : getNavBirdAnimation(animationId);

  const isAnimating = entranceActive || isPlaying;

  const selectAnimation = (id: string) => {
    if (entranceActive) return;
    if (id === NAV_BIRD_IDLE.id) {
      setAnimationId(NAV_BIRD_IDLE.id);
      setIsPlaying(false);
      return;
    }
    setAnimationId(id);
    setIsPlaying(true);
  };

  return (
    <div className="nav-bird-wrap">
      <div ref={ref} className="nav-bird" aria-hidden>
        <Spritesheet
          src={assetUrl(activeConfig.src)}
          rows={activeConfig.rows}
          columns={activeConfig.columns}
          frameCount={activeConfig.frameCount}
          fps={activeConfig.fps}
          autoPlay={isAnimating}
          loop={isAnimating}
          idleFrame={activeConfig.idleFrame ?? 0}
          chromaKey={activeConfig.chromaKey}
          alt=""
          className="nav-bird-sprite"
        />
      </div>

      {!entranceActive ? (
        <div className="nav-bird-controls" role="group" aria-label="Bird animations">
          <button
            type="button"
            className={`nav-bird-control${animationId === NAV_BIRD_IDLE.id && !isPlaying ? " is-active" : ""}`}
            onClick={() => selectAnimation(NAV_BIRD_IDLE.id)}
          >
            Idle
          </button>
          {NAV_BIRD_PICKER_ANIMATIONS.map((animation) => (
            <button
              key={animation.id}
              type="button"
              className={`nav-bird-control${animationId === animation.id && isPlaying ? " is-active" : ""}`}
              onClick={() => selectAnimation(animation.id)}
            >
              {animation.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
});
