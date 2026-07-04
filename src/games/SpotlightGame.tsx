import { useEffect, useState } from "react";
import type { Reflection } from "@/components/ReflectionScreen";
import { SoftButton } from "@/components/SoftButton";

export function SpotlightGame({ onComplete }: { onComplete: (reflection: Reflection) => void }) {
  const [x, setX] = useState(8);
  const [checks, setChecks] = useState(0);
  const [estimate, setEstimate] = useState(8);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") setX((value) => Math.min(100, value + 5));
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") setX((value) => Math.max(0, value - 5));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const actual = Math.min(12, 2 + Math.floor(checks * 0.7) + Math.floor(x / 38));
  const finish = () => {
    const over = estimate > actual + 4;
    onComplete({
      title: "הזרקור הפנימי",
      text: over
        ? "הרגשת חשוף יותר ממה שהחדר הראה בפועל. לפעמים המבט הפנימי חזק יותר מהמבט של אחרים."
        : checks >= 3
          ? "ככל שבדקת את עצמך יותר, הסימן הרגיש גדול יותר. לא כי הוא בהכרח גדל בעולם, אלא כי תשומת הלב שלך התקרבה אליו."
          : "הצלחת לקרוא את החדר יחסית קרוב, ועדיין ייתכן שהבדיקות העצמיות שינו את התחושה בזמן אמת.",
      stats: [
        { label: "הניחוש שלך", value: `${estimate} מבטים` },
        { label: "בפועל", value: `${actual} מבטים` },
        { label: "בדיקות עצמיות", value: checks },
      ],
    });
  };

  return (
    <section className="mx-auto flex min-h-screen max-w-[1280px] flex-col px-6 pb-24 pt-32">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="dala-label">הזרקור</div>
          <p className="mt-2 text-sm text-ash">עברו את החדר. מקלדת: A / חץ שמאלה.</p>
        </div>
        <SoftButton variant="ghost" onClick={finish}>לדלג לרפלקציה</SoftButton>
      </div>

      <div className="relative min-h-[440px] overflow-hidden rounded-[24px] bg-black">
        <div className="absolute inset-y-16 left-10 w-1 bg-saffron/70" />
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="absolute h-2 w-2 rounded-full bg-mist/50" style={{ left: `${18 + (i % 6) * 12}%`, top: `${25 + Math.floor(i / 6) * 20}%` }} />
        ))}
        <div
          className="absolute top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-iris/10 transition-all duration-300"
          style={{ right: `${x}%`, transform: `translate(50%, -50%) scale(${1 + checks * 0.12})` }}
        />
        <button
          className="focus-ring absolute top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-white transition-all duration-300"
          style={{ right: `${x}%`, transform: `translate(50%, -50%) scale(${1 + checks * 0.08})` }}
          aria-label="השחקן"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <SoftButton onClick={() => setX((value) => Math.min(100, value + 10))}>להתקדם</SoftButton>
        <SoftButton variant="ghost" onClick={() => setChecks((value) => value + 1)}>בדיקה עצמית</SoftButton>
        {x >= 94 && <SoftButton variant="ghost" onClick={() => setDone(true)}>הגעתי</SoftButton>}
      </div>

      {done && (
        <div className="mx-auto mt-10 max-w-xl text-center">
          <label className="text-sm text-mist" htmlFor="estimate">כמה מבטים הופנו אליך לדעתך?</label>
          <input id="estimate" type="range" min="0" max="20" value={estimate} onChange={(e) => setEstimate(Number(e.target.value))} className="mt-5 w-full accent-[#8052ff]" />
          <div className="mt-3 text-3xl text-white">{estimate}</div>
          <SoftButton className="mt-6" onClick={finish}>לראות מה קרה</SoftButton>
        </div>
      )}
    </section>
  );
}
