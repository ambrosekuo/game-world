# Game World — Project Direction

## What this project is

This is a **portfolio demonstration**, not a finished agency site. The goal is to show what I can build in code: layered interactive scenes, purposeful motion, responsive composition, and frontend craft that goes beyond what an AI template can produce.

The homepage hero is a **living landscape** — a React scene where atmosphere, story, and interaction are built in separate layers that move together. Visitors should feel the difference between a generated layout and a considered digital experience.

**Positioning statement:**

> AI can generate pages. I create websites that feel alive.

This is not anti-AI. It is pro-craft. Modern tooling (including AI) accelerates production; taste, rhythm, motion, and engineering judgment are what make work memorable.

---

## Brand core

### Primary idea

**You don't need another website. You need a digital experience people remember.**

Supporting angles:

- AI can make a layout. I build the feeling.
- Websites with pulse, motion, and intention.

### Philosophy (use throughout the site)

- AI can produce a website. It cannot understand why a moment feels right.
- Templates can fill a screen. Craft makes people feel something.
- The future of the web is not more pages. It is more presence.
- A great website should move with purpose, respond with care, and tell a story without needing to explain itself.
- I believe websites should feel less like brochures and more like places.
- Every scroll, hover, transition, and pause is part of the brand.
- Good design is not decoration. It is direction.
- Your website is often the first time someone experiences your brand. It should not feel auto-generated.
- The details are the difference: the timing of a transition, the confidence of a layout, the weight of a button, the way a page reveals itself.

### One-liners (section headers)

- Built by hand. Enhanced by technology.
- More than pages. Digital places.
- Design with motion. Engineering with taste.
- Static is forgettable. Interaction is memorable.
- Your brand should not feel like a template.
- Where strategy becomes motion.
- Where websites become experiences.
- Human taste. Modern tooling. Living interfaces.
- Not just responsive. Responsive to people.
- The web should feel alive again.

---

## Brand name directions

| Name | Tagline | Tone |
|------|---------|------|
| **Human After All** | Websites with a human pulse. | Philosophical, confident |
| **Living Web Studio** | Websites that breathe. | Warm, descriptive |
| **Pulse Studio** | Give your brand a pulse online. | Direct, energetic |
| **Vivid Systems** | Where brand becomes interaction. | Technical + design |
| **Breathwork Digital** | Breathe life into the web. | Artsy, memorable |

**Working title for this build:** Pulse Web Studio

---

## Hero copy options

### Recommended (clean + strong)

> **Websites that breathe.**
> I design and build interactive brand experiences that AI templates cannot replicate — thoughtful motion, polished interfaces, and human-centered details that make your website feel alive.

CTA: **Start a project** · **Explore the experience**

### Premium

> **Bring your brand to life online.**
> I craft modern web experiences with motion, interaction, and visual storytelling — turning static websites into memorable digital worlds.

### Direct

> **AI can generate a page. I build the experience.**
> Custom websites with personality, motion, strategy, and the small human details that make people stay.

### Agency-style

> **Digital experiences with a pulse.**
> I help brands stand out with modern web design, interactive storytelling, and frontend craft that feels considered from the first scroll to the final click.

### Bold

> **No lifeless websites.**
> I build expressive, interactive web experiences that make brands feel alive.

### Poetic

> **The web is becoming automated. Your brand should feel more human than ever.**
> I create interactive websites with motion, atmosphere, and intention — the kind of digital experiences AI can imitate, but not truly feel.

### Practical / business

> **Stand out in a world of sameness.**
> AI has made basic websites easier than ever. That means the bar for memorable work is higher. I help brands create web experiences with strategy, polish, interaction, and personality.

### Complete homepage hero (Pulse Web Studio)

> **Websites that breathe.**
> I build modern, interactive brand experiences for companies that want more than another AI-generated page. Through motion, storytelling, and frontend craft, I turn websites into places people remember.

CTA: **Build something alive** · **See the experience**

Supporting line: `React · Next.js · Motion · Brand Systems · Interactive UI`

---

## Services framing

Avoid generic "web design and development." Frame the offer around outcomes:

| Service | Description |
|-------|-------------|
| **Interactive Brand Websites** | Custom landing pages and marketing sites with motion, storytelling, and high-end frontend polish. |
| **Product Experience Design** | Interfaces that feel intuitive, modern, and memorable — from dashboards to onboarding flows. |
| **Motion & Microinteractions** | Scroll effects, hover states, transitions, and animated moments that give your brand personality. |
| **Frontend Engineering** | React, Next.js, TypeScript, animation systems, performance, accessibility, and scalable component architecture. |
| **AI-Enhanced Workflows** | Using modern AI tools where they help — without letting them replace taste, strategy, or craft. |

---

## The layered landscape metaphor

The hero scene is the brand story told in code. Each layer maps to a part of how I think about web work:

| Layer | Brand meaning | In this project |
|-------|---------------|-----------------|
| **Background** | Atmosphere / brand mood | Looping cloud video + mountain imagery set tone and depth |
| **Midground** | Story / positioning | Hills, trees, spritesheet characters — the narrative middle ground |
| **Foreground** | Interaction / details | Grass tiles that respond on hover with growing animation |
| **Motion** | Life / personality | Video loops, sprite animation, timed playback, hover triggers |
| **Clickable objects** | Services / case studies | Trees (hover-activated sprites) — future: links to work sections |
| **Changing environment** | Responsive brand system | ResizeObserver tiling, variant props, composable scene layers |

### Section copy tied to the scene

> **A website is built in layers.**
> Strategy in the background. Story in the middle. Interaction at the surface. When they move together, the brand feels alive.

This line is not marketing fluff — it describes the actual architecture of `GameHeroScene`.

---

## What this demo proves (technical showcase)

This project exists to answer: *"Can you actually build this?"* The scene demonstrates concrete skills a client or employer would care about.

### 1. Composable scene architecture

`GameHeroScene` is a layered `<section>` with a clear z-index stack, slot for hero content (`children`), and swappable grass variants. The scene is a reusable shell — not a one-off page dump.

```
CloudVideo (z:1) → background image (z:2) → ForegroundGrass (z:3) → midground + trees (z:4) → content (z:5)
```

### 2. Canvas-based spritesheet animation

`Spritesheet` is a custom React component that:

- Loads a grid-based spritesheet and renders frames to `<canvas>`
- Supports configurable FPS, frame count, loop, autoplay, and hover-triggered playback
- Applies runtime chroma keying (near-black → transparent) for JPEG assets without alpha
- Exposes accessible `role="img"` and `aria-label`

Used in `MidgroundTrees` for hover-activated tree animation across nine placed instances with varied scale and horizontal flip.

### 3. Video as a motion layer

- **CloudVideo** — ambient background loop with controlled `playbackRate` for subtle atmosphere
- **ForegroundGrass** — per-tile hover video that plays to a defined progress point (40%) then holds, creating a "grass growing" microinteraction without looping endlessly

### 4. Responsive, performance-aware layout

- `ResizeObserver` on the foreground container calculates how many grass tiles are needed to fill the viewport width
- `dvh` units for full-viewport height across mobile browsers
- `playsInline`, `muted`, and `preload="metadata"` for mobile-friendly video behavior
- Pointer-events layering so decorative layers don't block interaction where it matters

### 5. Modern stack fluency

- **Next.js 16** (App Router)
- **React 19** with client/server component boundaries (`"use client"` only where needed)
- **TypeScript** with typed props and exported variant types
- **Tailwind CSS 4** for typography and layout on top of custom CSS for scene-specific positioning

### 6. Craft details that separate this from a template

- Trees animate on hover, not on load — reward curiosity
- Grass growth pauses at a chosen frame — intentional, not noisy
- Cloud playback is slowed — atmosphere over spectacle
- Spritesheet chroma key handles real-world asset constraints (JPEG exports)
- Scene content re-enables pointer events only on interactive children

---

## Component map

| Component | Responsibility |
|-----------|----------------|
| `GameHeroScene` | Orchestrates all layers; accepts `grass` variant and `children` for hero copy |
| `CloudVideo` | Ambient looping sky/atmosphere |
| `ForegroundGrass` | Tiled interactive grass strip with hover video |
| `MidgroundTrees` | Positioned tree sprites with hover animation |
| `Spritesheet` | Reusable canvas spritesheet renderer (trees, future: dragon, etc.) |

### Assets

| Asset | Role |
|-------|------|
| `clouds-loop.mp4` | Background atmosphere |
| `grass-growing.mp4` | Foreground hover microinteraction |
| `tree-spritesheet.png` | Midground hover animation |
| `foreground-grass-primary.png` / `foreground-grass.png` | Foreground variants |
| `background-mountains.png`, `midground-hills-trees.png` | Static depth layers |

---

## Roadmap — from demo to portfolio site

This scene is the **proof of craft**. The full site wraps it in strategy, copy, and conversion.

### Phase 1 — Hero (current)

- [x] Layered scene with video, spritesheets, and hover interactions
- [ ] Replace placeholder "Game World" heading with chosen hero copy
- [ ] Add CTAs: "Build something alive" / "See the experience"
- [ ] Add supporting tech line under hero

### Phase 2 — Narrative sections

Use scroll or scene transitions to reveal:

1. **The layered idea** — "A website is built in layers" (maps to the scene)
2. **Services** — five framed offerings (see above)
3. **Philosophy** — 2–3 rotating or scrolling belief statements
4. **Selected work** — case studies (can use clickable scene objects as entry points)

### Phase 3 — Depth and polish

- [ ] Dragon or other spritesheet characters as additional interactive elements
- [ ] Parallax or scroll-linked motion between layers
- [ ] Reduced-motion media query respect
- [ ] Performance audit (lazy video, image sizing, LCP)
- [ ] Contact / project inquiry flow

### Phase 4 — Deploy and present

- [ ] Deploy to Vercel (or similar)
- [ ] Write 2–3 sentence project summary for portfolio listings
- [ ] Optional: short screen recording showing hover interactions

---

## How to talk about this project

**One sentence:**

> An interactive hero scene built in React and Next.js that demonstrates layered composition, canvas spritesheet animation, and purposeful microinteractions — a living homepage that shows what "websites that breathe" means in code.

**For a portfolio case study:**

> Most agency sites say they build memorable experiences. This one starts by being one. The homepage is a composable scene: atmospheric video in the background, hover-activated sprite trees in the midground, and grass tiles that grow on interaction in the foreground. Every layer is a React component with real engineering behind it — ResizeObserver tiling, canvas chroma keying, timed video playback — not a Webflow embed or an AI-generated template.

**For a client pitch:**

> I don't compete on "can I make a website." AI already does that. I compete on whether your site feels like a place — whether motion has intention, whether details reward attention, whether the first scroll tells someone you care. This project is the proof.

---

## Open decisions

Track these before shipping the full site:

1. **Final brand name** — Pulse Studio, Living Web Studio, or another direction?
2. **Hero copy variant** — clean (Option A), direct (Option C), or poetic?
3. **Tone balance** — how premium vs. approachable?
4. **Scene as full page vs. hero only** — does the landscape persist on scroll or hand off to a conventional layout?
5. **Case study integration** — do trees/objects link to projects, or is the scene purely atmospheric?

---

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Hover the trees and foreground grass to see interactions.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4
