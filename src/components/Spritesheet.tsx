"use client";

import { useEffect, useRef, useState } from "react";
import "./Spritesheet.css";

export type SpritesheetProps = {
  src: string;
  rows: number;
  columns: number;
  /** Total frames to play (defaults to rows × columns). Use when the sheet has empty cells. */
  frameCount?: number;
  fps?: number;
  autoPlay?: boolean;
  /** When true, animation only plays while the element is hovered. */
  playOnHover?: boolean;
  loop?: boolean;
  /** Treat near-black pixels as transparent (for JPEG exports without alpha). */
  chromaKey?: boolean;
  chromaKeyThreshold?: number;
  className?: string;
  alt?: string;
  style?: React.CSSProperties;
};

export function Spritesheet({
  src,
  rows,
  columns,
  frameCount = rows * columns,
  fps = 12,
  autoPlay = true,
  playOnHover = false,
  loop = true,
  chromaKey = true,
  chromaKeyThreshold = 40,
  className = "",
  alt = "",
  style,
}: SpritesheetProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [frame, setFrame] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const isPlaying = playOnHover ? isHovering : autoPlay;

  useEffect(() => {
    const image = new Image();
    image.src = src;

    const handleLoad = () => {
      imageRef.current = image;
      setIsLoaded(true);
    };

    image.addEventListener("load", handleLoad);
    image.addEventListener("error", () => setIsLoaded(false));

    return () => {
      image.removeEventListener("load", handleLoad);
      image.removeEventListener("error", () => setIsLoaded(false));
    };
  }, [src]);

  useEffect(() => {
    if (!isPlaying || frameCount <= 1) return;

    const interval = window.setInterval(() => {
      setFrame((current) => {
        if (current + 1 >= frameCount) {
          return loop ? 0 : current;
        }
        return current + 1;
      });
    }, 1000 / fps);

    return () => window.clearInterval(interval);
  }, [isPlaying, frameCount, fps, loop]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image || !isLoaded) return;

    const context = canvas.getContext("2d", { willReadFrequently: chromaKey });
    if (!context) return;

    const frameWidth = image.naturalWidth / columns;
    const frameHeight = image.naturalHeight / rows;
    const col = frame % columns;
    const row = Math.floor(frame / columns);

    canvas.width = frameWidth;
    canvas.height = frameHeight;

    context.clearRect(0, 0, frameWidth, frameHeight);
    context.drawImage(
      image,
      col * frameWidth,
      row * frameHeight,
      frameWidth,
      frameHeight,
      0,
      0,
      frameWidth,
      frameHeight,
    );

    if (!chromaKey) return;

    const { data } = context.getImageData(0, 0, frameWidth, frameHeight);

    for (let index = 0; index < data.length; index += 4) {
      const red = data[index];
      const green = data[index + 1];
      const blue = data[index + 2];

      if (
        red <= chromaKeyThreshold &&
        green <= chromaKeyThreshold &&
        blue <= chromaKeyThreshold
      ) {
        data[index + 3] = 0;
      }
    }

    context.putImageData(
      new ImageData(data, frameWidth, frameHeight),
      0,
      0,
    );
  }, [frame, columns, rows, isLoaded, chromaKey, chromaKeyThreshold]);

  return (
    <canvas
      ref={canvasRef}
      className={`spritesheet ${className}`.trim()}
      style={style}
      role="img"
      aria-label={alt}
      onMouseEnter={playOnHover ? () => setIsHovering(true) : undefined}
      onMouseLeave={
        playOnHover
          ? () => {
              setIsHovering(false);
              setFrame(0);
            }
          : undefined
      }
    />
  );
}
