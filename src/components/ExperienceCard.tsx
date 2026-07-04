import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Game } from "@/lib/games";

const accentClass = {
  iris: "text-iris",
  saffron: "text-saffron",
  verdant: "text-verdant",
};

export function ExperienceCard({ game, index, preview }: { game: Game; index: number; preview: ReactNode }) {
  return (
    <article
      className="floating-card group min-h-[360px] p-6 opacity-0 animate-fade-in"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {preview}
      <div className="mt-6 flex items-start justify-between gap-4">
        <span className={`text-xs font-semibold ${accentClass[game.accent]}`}>{game.construct}</span>
        <span className="shrink-0 text-xs text-ash">{game.duration}</span>
      </div>
      <h3 className="void-title mt-4 text-[34px] text-ivory transition group-hover:text-white sm:text-[42px]">
        {game.title}
      </h3>
      <p className="mt-4 min-h-[54px] text-[15px] font-light leading-relaxed text-mist">
        {game.description}
      </p>
      <Link
        to={game.route}
        className="iris-button focus-ring mt-7 inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-[0.025em]"
      >
        להיכנס
      </Link>
    </article>
  );
}
