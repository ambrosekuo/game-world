"use client";

import "./MidgroundTrees.css";
import { Spritesheet } from "@/components/Spritesheet";
import { assetUrl } from "@/lib/assets";

type TreePlacement = {
  left: string;
  height: number;
  flip?: boolean;
};

const TREES: TreePlacement[] = [
  { left: "2%", height: 260 },
  { left: "12%", height: 190, flip: true },
  { left: "24%", height: 310 },
  { left: "36%", height: 210, flip: true },
  { left: "48%", height: 280 },
  { left: "60%", height: 200, flip: true },
  { left: "72%", height: 300 },
  { left: "84%", height: 220, flip: true },
  { left: "93%", height: 250 },
];

export function MidgroundTrees() {
  return (
    <div className="midground-trees" aria-hidden>
      {TREES.map((tree, index) => (
        <Spritesheet
          key={index}
          src={assetUrl("/images/tree-spritesheet.png")}
          rows={4}
          columns={4}
          frameCount={15}
          fps={10}
          loop
          autoPlay={false}
          playOnHover
          className={`midground-tree${tree.flip ? " midground-tree--flip" : ""}`}
          alt=""
          style={
            {
              left: tree.left,
              "--tree-height": `${tree.height}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
