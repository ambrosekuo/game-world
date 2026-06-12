"use client";

import "./HeroContent.css";

export function HeroContent() {
  return (
    <div className="hero">
      <p className="hero-eyebrow">Pulse Web Studio</p>
      <h1 className="hero-title">Websites that breathe.</h1>
      <p className="hero-subtitle">
        I build interactive brand experiences with motion, storytelling, and
        frontend craft — the kind of digital presence AI templates cannot
        replicate.
      </p>
      <div className="hero-ctas">
        <a className="hero-cta hero-cta--primary" href="mailto:hello@example.com">
          Build something alive
        </a>
        <a className="hero-cta hero-cta--secondary" href="#work">
          See the experience
        </a>
      </div>
    </div>
  );
}
