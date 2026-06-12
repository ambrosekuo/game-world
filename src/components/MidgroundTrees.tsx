"use client";

import "./MidgroundTrees.css";
import { Spritesheet } from "@/components/Spritesheet";
import { assetUrl } from "@/lib/assets";
import { useScrollLandingImpact } from "@/hooks/useScrollLandingImpact";
import {
  getTreeHoverAnimation,
  TREE_LANDING,
  TREE_LANDING_PLAYBACK_MS,
  type TreeType,
} from "@/lib/treeAnimations";

type TreePlacement = {
  left: string;
  height: number;
  flip?: boolean;
  type?: TreeType;
};

const TREES: TreePlacement[] = [
  { left: "2%", height: 260 },
  { left: "12%", height: 190, flip: true, type: "apple" },
  { left: "24%", height: 310, type: "apple" },
  { left: "36%", height: 210, flip: true },
  { left: "48%", height: 280 },
  { left: "60%", height: 200, flip: true, type: "apple" },
  { left: "72%", height: 300 },
  { left: "84%", height: 220, flip: true },
  { left: "93%", height: 250, type: "apple" },
];

type MidgroundTreeProps = {
  tree: TreePlacement;
  landingPlayKey: number;
  isLanding: boolean;
};

function MidgroundTree({ tree, landingPlayKey, isLanding }: MidgroundTreeProps) {
  const flipClass = tree.flip ? " midground-tree--flip" : "";
  const hover = getTreeHoverAnimation(tree.type);

  return (
    <div
      className="midground-tree-wrap"
      onDragStart={(event) => event.preventDefault()}
      style={
        {
          left: tree.left,
          "--tree-height": `${tree.height}px`,
        } as React.CSSProperties
      }
    >
      <Spritesheet
        src={assetUrl(hover.src)}
        rows={hover.rows}
        columns={hover.columns}
        frameCount={hover.frameCount}
        fps={hover.fps}
        loop={hover.loop}
        autoPlay={false}
        playOnHover={!isLanding && hover.playOnHover}
        chromaKey={hover.chromaKey}
        idleFrame={hover.idleFrame}
        className={`midground-tree${flipClass}`}
        alt=""
        style={
          {
            "--tree-height": `${tree.height}px`,
          } as React.CSSProperties
        }
      />
      {isLanding && landingPlayKey > 0 ? (
        <Spritesheet
          src={assetUrl(TREE_LANDING.src)}
          rows={TREE_LANDING.rows}
          columns={TREE_LANDING.columns}
          frameCount={TREE_LANDING.frameCount}
          fps={TREE_LANDING.fps}
          loop={TREE_LANDING.loop}
          autoPlay={false}
          chromaKey={TREE_LANDING.chromaKey}
          playToken={landingPlayKey}
          className={`midground-tree midground-tree-landing${flipClass}`}
          alt=""
          style={
            {
              "--tree-height": `${tree.height}px`,
            } as React.CSSProperties
          }
        />
      ) : null}
    </div>
  );
}

export function MidgroundTrees() {
  const { playKey, isPlaying } = useScrollLandingImpact(TREE_LANDING_PLAYBACK_MS);

  return (
    <div className="midground-trees" aria-hidden>
      {TREES.map((tree, index) => (
        <MidgroundTree
          key={index}
          tree={tree}
          landingPlayKey={playKey}
          isLanding={isPlaying}
        />
      ))}
    </div>
  );
}
