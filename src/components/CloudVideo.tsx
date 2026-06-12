"use client";

import { useEffect, useRef } from "react";
import { assetUrl } from "@/lib/assets";
import "./CloudVideo.css";

type CloudVideoProps = {
  src?: string;
  playbackRate?: number;
};

export function CloudVideo({
  src = assetUrl("/videos/clouds-loop.mp4"),
  playbackRate = 0.5,
}: CloudVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const applyPlaybackRate = () => {
      video.playbackRate = playbackRate;
    };

    applyPlaybackRate();
    video.addEventListener("loadedmetadata", applyPlaybackRate);
    video.addEventListener("play", applyPlaybackRate);

    return () => {
      video.removeEventListener("loadedmetadata", applyPlaybackRate);
      video.removeEventListener("play", applyPlaybackRate);
    };
  }, [playbackRate]);

  return (
    <video
      ref={videoRef}
      className="clouds"
      src={src}
      autoPlay
      muted
      loop
      playsInline
      draggable={false}
    />
  );
}
