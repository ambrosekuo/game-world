"use client";

import { useEffect, useRef, useState } from "react";
import { ForegroundDust } from "@/components/ForegroundDust";
import "./ForegroundGrass.css";
import { assetUrl } from "@/lib/assets";
import { useGrassDustImpact } from "@/hooks/useGrassDustImpact";

const DEFAULT_HOVER_VIDEO = "/videos/grass-growing.mp4";
const STOP_AT_PROGRESS = 0.4;

type GrassTileProps = {
  src: string;
  hoverVideoSrc: string;
};

function GrassTile({ src, hoverVideoSrc }: GrassTileProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stopTimeRef = useRef<number | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const getStopTime = (video: HTMLVideoElement) => {
    if (!video.duration || Number.isNaN(video.duration)) return null;
    return video.duration * STOP_AT_PROGRESS;
  };

  const pauseAtStopTime = () => {
    const video = videoRef.current;
    if (!video) return;

    const stopTime = stopTimeRef.current ?? getStopTime(video);
    if (stopTime === null) return;

    stopTimeRef.current = stopTime;

    if (video.currentTime >= stopTime) {
      video.currentTime = stopTime;
      video.pause();
      setIsComplete(true);
    }
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    stopTimeRef.current = getStopTime(video);
  };

  const handleTimeUpdate = () => {
    pauseAtStopTime();
  };

  const handleMouseEnter = () => {
    setShowVideo(true);
    const video = videoRef.current;
    if (!video || isComplete) return;

    void video.play();
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (!video || isComplete) return;

    video.pause();
  };

  return (
    <div
      className="foreground-tile-wrap"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onDragStart={(event) => event.preventDefault()}
    >
      <img className="foreground-tile" src={src} alt="" draggable={false} />
      <video
        ref={videoRef}
        className={`foreground-tile-video${showVideo ? " is-visible" : ""}`}
        src={hoverVideoSrc}
        muted
        playsInline
        preload="metadata"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
      />
    </div>
  );
}

type ForegroundGrassProps = {
  src: string;
  hoverVideoSrc?: string;
};

export function ForegroundGrass({
  src,
  hoverVideoSrc = assetUrl(DEFAULT_HOVER_VIDEO),
}: ForegroundGrassProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tileCount, setTileCount] = useState(0);
  const { playKey, isPlaying } = useGrassDustImpact();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateTileCount = () => {
      const { offsetWidth, offsetHeight } = container;
      if (offsetHeight === 0) return;

      const tileWidth = offsetHeight;
      setTileCount(Math.ceil(offsetWidth / tileWidth) + 1);
    };

    updateTileCount();

    const observer = new ResizeObserver(updateTileCount);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="foreground" aria-hidden>
      {Array.from({ length: tileCount }, (_, index) => (
        <GrassTile key={index} src={src} hoverVideoSrc={hoverVideoSrc} />
      ))}
      <ForegroundDust playKey={playKey} isPlaying={isPlaying} />
    </div>
  );
}
