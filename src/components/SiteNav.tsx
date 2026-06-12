"use client";

import { useEffect, useRef, useState } from "react";
import { NavBird } from "@/components/NavBird";
import { NavTether } from "@/components/NavTether";
import "./SiteNav.css";

const NAV_LINKS = [
  { href: "#studio", label: "Studio" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
] as const;

const CONTACT_EMAIL = "hello@example.com";

export function SiteNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [flyInDone, setFlyInDone] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const birdRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      setHasEntered(true);
      setFlyInDone(true);
      return;
    }

    const frame = requestAnimationFrame(() => setHasEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const handleFlyInEnd = (event: React.AnimationEvent<HTMLDivElement>) => {
    if (event.animationName !== "site-nav-links-slide-in") return;
    setFlyInDone(true);
  };

  return (
    <header className={`site-nav${isOpen ? " site-nav--open" : ""}`}>
      <div className="site-nav-inner">
        <a className="site-nav-brand" href="#studio" onClick={closeMenu}>
          Pulse
        </a>

        <div
          ref={endRef}
          className={`site-nav-end${hasEntered ? " site-nav-end--entered" : ""}${flyInDone ? " site-nav-end--landed" : ""}`}
          onAnimationEnd={handleFlyInEnd}
        >
          <NavTether
            containerRef={endRef}
            birdRef={birdRef}
            listRef={listRef}
            toggleRef={toggleRef}
            isFlying={!flyInDone}
            isBroken={flyInDone}
          />

          <NavBird ref={birdRef} entranceActive={!flyInDone} />

          <button
            ref={toggleRef}
            type="button"
            className="site-nav-toggle"
            aria-expanded={isOpen}
            aria-controls="site-nav-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="site-nav-toggle-bar" />
            <span className="site-nav-toggle-bar" />
          </button>

          <nav id="site-nav-menu" className="site-nav-menu" aria-label="Main">
            <ul ref={listRef} className="site-nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    className="site-nav-link"
                    href={link.href}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className="site-nav-link site-nav-link--cta"
                  href={`mailto:${CONTACT_EMAIL}`}
                  onClick={closeMenu}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
