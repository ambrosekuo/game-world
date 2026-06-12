import { BackToTop } from "@/components/BackToTop";
import { CloudVideo } from "@/components/CloudVideo";
import { ForegroundRocks } from "@/components/ForegroundRocks";
import { GameHeroScene } from "@/components/GameHeroScene";
import { HeroContent } from "@/components/HeroContent";
import { SiteNav } from "@/components/SiteNav";
import "@/components/Landscape.css";
import "@/components/SiteSections.css";

export default function Home() {
  return (
    <>
      <SiteNav />
      <CloudVideo />
      <BackToTop />

      <div className="landscape select-none">
        <div className="landscape-hero">
          <GameHeroScene>
            <HeroContent />
          </GameHeroScene>
        </div>
        <ForegroundRocks />
      </div>

      <main>
        <section id="work" className="site-section">
          <div className="site-section-inner">
            <p className="site-section-eyebrow">Selected work</p>
            <h2 className="site-section-title">Experiences with a pulse.</h2>
            <p className="site-section-copy">
              Case studies coming soon — interactive brand sites, product
              interfaces, and motion systems built with intentional frontend
              craft.
            </p>
          </div>
        </section>

        <section id="services" className="site-section">
          <div className="site-section-inner">
            <p className="site-section-eyebrow">Services</p>
            <h2 className="site-section-title">More than pages.</h2>
            <p className="site-section-copy">
              Interactive brand websites, product experience design, motion and
              microinteractions, frontend engineering, and AI-enhanced workflows.
            </p>
          </div>
        </section>

        <section id="approach" className="site-section">
          <div className="site-section-inner">
            <p className="site-section-eyebrow">Approach</p>
            <h2 className="site-section-title">A website is built in layers.</h2>
            <p className="site-section-copy">
              Strategy in the background. Story in the middle. Interaction at the
              surface. When they move together, the brand feels alive.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
