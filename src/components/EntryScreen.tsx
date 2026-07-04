import type { Game } from "@/lib/games";
import { SoftButton } from "@/components/SoftButton";
import { GamePreview } from "@/components/GamePreview";

export function EntryScreen({ game, onStart, onBack }: { game: Game; onStart: () => void; onBack: () => void }) {
  return (
    <section className="relative mx-auto grid min-h-screen max-w-[1280px] items-center gap-12 px-6 pb-24 pt-32 lg:grid-cols-[1.05fr_.95fr]">
      <div>
        <div className="dala-label">{game.construct}</div>
        <h1 className="void-title mt-5 max-w-3xl text-[56px] text-ivory sm:text-[84px] lg:text-[104px]">
          {game.title}
        </h1>
        <p className="void-body mt-7 max-w-xl">{game.instruction}</p>
        <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-ash">
          החוויה קצרה, אינטראקטיבית ולא אבחונית. מותר לעצור בכל רגע.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <SoftButton onClick={onStart}>להיכנס</SoftButton>
          <SoftButton variant="ghost" onClick={onBack}>לחזור לחוויות</SoftButton>
        </div>
      </div>
      <div className="relative min-h-[280px] lg:min-h-[500px]">
        <div className="absolute inset-0 scale-125 opacity-70 blur-[1px]">
          <GamePreview id={game.id} />
        </div>
      </div>
    </section>
  );
}
