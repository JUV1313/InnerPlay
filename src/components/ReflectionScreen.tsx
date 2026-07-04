import type { Game } from "@/lib/games";
import { SoftButton } from "@/components/SoftButton";
import { ScienceNote } from "@/components/ScienceNote";

export type Reflection = {
  title: string;
  text: string;
  stats: Array<{ label: string; value: string | number }>;
};

export function ReflectionScreen({
  game,
  reflection,
  onReplay,
  onBack,
}: {
  game: Game;
  reflection: Reflection;
  onReplay: () => void;
  onBack: () => void;
}) {
  return (
    <section className="relative mx-auto min-h-screen max-w-[1280px] px-6 pb-24 pt-32">
      <div className="grid gap-16 lg:grid-cols-[1fr_.9fr]">
        <div>
          <div className="dala-label">מה נוצר כאן</div>
          <h1 className="void-title mt-5 max-w-3xl text-[54px] text-ivory sm:text-[78px]">
            {reflection.title}
          </h1>
          <p className="void-body mt-8 max-w-2xl">{reflection.text}</p>
          <p className="mt-10 max-w-2xl text-[28px] font-normal leading-tight tracking-[-0.03em] text-white sm:text-[42px]">
            {game.question}
          </p>
          <ScienceNote>{game.science}</ScienceNote>
          <div className="mt-12 flex flex-wrap gap-5">
            <SoftButton onClick={onReplay}>לשחק שוב</SoftButton>
            <SoftButton variant="ghost" onClick={onBack}>לחזור לחוויות</SoftButton>
          </div>
        </div>
        <dl className="grid content-start gap-8 pt-4 sm:grid-cols-2 lg:grid-cols-1">
          {reflection.stats.map((stat) => (
            <div key={stat.label} className="floating-card p-3">
              <dt className="text-xs font-semibold tracking-[0.025em] text-ash">{stat.label}</dt>
              <dd className="void-title mt-2 text-[48px] text-ivory">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
