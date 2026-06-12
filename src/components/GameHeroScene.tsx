import { ForegroundGrass } from "@/components/ForegroundGrass";
import { MidgroundTrees } from "@/components/MidgroundTrees";
import { SceneShell } from "@/components/SceneShell";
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
    <SceneShell>
      <div className="scene-drop scene-drop--midground">
        <MidgroundTrees />
      </div>

      <div className="scene-drop scene-drop--foreground">
        <ForegroundGrass src={assetUrl(GRASS_VARIANTS[grass])} />
      </div>

      {children ? <div className="scene-content">{children}</div> : null}
    </SceneShell>
  );
}
