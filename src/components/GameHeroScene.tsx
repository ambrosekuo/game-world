import "./GameHeroScene.css";
import { CloudVideo } from "@/components/CloudVideo";
import { ForegroundGrass } from "@/components/ForegroundGrass";
import { MidgroundTrees } from "@/components/MidgroundTrees";
import { assetUrl } from "@/lib/assets";

export const GRASS_VARIANTS = {
  primary: "/images/foreground-grass-primary.png",
  tall: "/images/foreground-grass.png",
} as const;

export type GrassVariant = keyof typeof GRASS_VARIANTS;

type GameHeroSceneProps = {
  grass?: GrassVariant;
  children?: React.ReactNode;
};

export function GameHeroScene({
  grass = "primary",
  children,
}: GameHeroSceneProps) {
  return (
    <section className="scene">
      <CloudVideo />

      <img
        className="background"
        src={assetUrl("/images/background-mountains.png")}
        alt=""
      />

      <img
        className="midground"
        src={assetUrl("/images/midground-hills-trees.png")}
        alt=""
      />

      <MidgroundTrees />

      <ForegroundGrass src={assetUrl(GRASS_VARIANTS[grass])} />

      {children ? <div className="scene-content">{children}</div> : null}
    </section>
  );
}
