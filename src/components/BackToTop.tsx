"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToGround } from "@/lib/scrollToGround";
import "./BackToTop.css";

const SHOW_AFTER_PX = 320;

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const scrollAnimRef = useRef<{ cancel: () => void } | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > SHOW_AFTER_PX);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => scrollAnimRef.current?.cancel();
  }, []);

  const scrollToTop = () => {
    scrollAnimRef.current?.cancel();
    scrollAnimRef.current = scrollToGround();
  };

  return (
    <button
      type="button"
      className={`back-to-top${isVisible ? " back-to-top--visible" : ""}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
    >
      <span className="back-to-top-arrow" aria-hidden>
        ↑
      </span>
    </button>
  );
}
