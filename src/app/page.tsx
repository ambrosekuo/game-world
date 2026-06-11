import { GameHeroScene } from "@/components/GameHeroScene";

export default function Home() {
  return (
    <div className="relative h-dvh min-h-dvh w-full">
      <GameHeroScene>
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">
          Game World
        </h1>
      </GameHeroScene>
    </div>
  );
}
