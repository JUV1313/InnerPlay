import type { GameId } from "@/lib/games";

export function GamePreview({ id }: { id: GameId }) {
  return (
    <div className="relative h-36 overflow-hidden rounded-[24px] bg-transparent" aria-hidden="true">
      <div className="absolute inset-0 opacity-80">
        {id === "absence" && <AbsencePreview />}
        {id === "spotlight" && <SpotlightPreview />}
        {id === "choice" && <ChoicePreview />}
        {id === "pride" && <PridePreview />}
        {id === "resentment" && <ResentmentPreview />}
      </div>
    </div>
  );
}

function AbsencePreview() {
  return (
    <svg viewBox="0 0 300 160" className="h-full w-full">
      <circle cx="150" cy="80" r="32" fill="#000" stroke="#8052ff" strokeOpacity=".5" />
      <circle cx="150" cy="80" r="58" fill="none" stroke="#bdbdbd" strokeOpacity=".16" strokeDasharray="4 10" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        const x = 150 + Math.cos(angle) * 58;
        const y = 80 + Math.sin(angle) * 58;
        return <circle key={i} cx={x} cy={y} r="4" fill={i % 2 ? "#ffb829" : "#8052ff"} />;
      })}
    </svg>
  );
}

function SpotlightPreview() {
  return (
    <svg viewBox="0 0 300 160" className="h-full w-full">
      <path d="M60 80 L220 35 L220 125 Z" fill="#8052ff" opacity=".12" />
      <circle cx="62" cy="80" r="8" fill="#ffffff" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={120 + (i % 4) * 38} cy={42 + Math.floor(i / 4) * 36} r="3" fill="#9a9a9a" opacity=".55" />)}
    </svg>
  );
}

function ChoicePreview() {
  return (
    <svg viewBox="0 0 300 160" className="h-full w-full">
      <rect x="52" y="42" width="76" height="76" rx="18" fill="none" stroke="#8052ff" strokeWidth="2" />
      <rect x="172" y="42" width="76" height="76" rx="18" fill="none" stroke="#9a9a9a" strokeWidth="1" opacity=".6" />
      <path d="M76 80h28M196 80h28" stroke="#ffb829" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PridePreview() {
  return (
    <svg viewBox="0 0 300 160" className="h-full w-full">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={130 - i * 8} y={112 - i * 24} width={40 + i * 16} height="18" rx="4" fill="none" stroke={i > 1 ? "#ffb829" : "#15846e"} opacity=".8" />)}
      <path d="M158 42l7 18M148 58l22-4" stroke="#8052ff" strokeLinecap="round" />
      <circle cx="66" cy="92" r="3" fill="#bdbdbd" opacity=".6" />
      <circle cx="236" cy="82" r="3" fill="#bdbdbd" opacity=".6" />
    </svg>
  );
}

function ResentmentPreview() {
  return (
    <svg viewBox="0 0 300 160" className="h-full w-full">
      {[
        [90, 54, 18, "#ffb829"],
        [160, 78, 26, "#8052ff"],
        [214, 104, 16, "#bdbdbd"],
        [118, 112, 12, "#15846e"],
      ].map(([cx, cy, r, color], i) => <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill="none" stroke={color as string} opacity=".72" />)}
      <path d="M70 128h160" stroke="#9a9a9a" strokeOpacity=".28" />
    </svg>
  );
}
