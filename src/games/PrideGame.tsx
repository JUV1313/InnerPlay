import { useState } from "react";
import type { Reflection } from "@/components/ReflectionScreen";
import { SoftButton } from "@/components/SoftButton";

export function PrideGame({ onComplete }: { onComplete: (reflection: Reflection) => void }) {
  const [build, setBuild] = useState(0);
  const [inflate, setInflate] = useState(0);
  const total = build + inflate;
  const stability = Math.max(0, Math.min(100, 45 + build * 5 - inflate * 4));
  const height = 80 + build * 8 + inflate * 14;

  const finish = () => {
    const mostlyBuild = build > inflate * 1.4;
    const mostlyInflate = inflate > build * 1.15;
    onComplete({
      title: mostlyBuild ? "גובה עם יסודות" : mostlyInflate ? "גבוה, אבל מתוח" : "שני סוגים של גובה",
      text: mostlyBuild
        ? "בנית לאט יותר, אבל המבנה נשאר יציב יותר וקיבל תמיכה מהסביבה."
        : mostlyInflate
          ? "הגעת מהר לגובה. המחיר היה סדקים, ריחוק וחוסר יציבות."
          : "ניסית גם לבנות וגם לנפח. לפעמים גאווה נעה בין הישג שמחזיק אותנו לבין צורך להיראות גדולים יותר ממה שאנחנו מרגישים.",
      stats: [
        { label: "פעולות בנייה", value: build },
        { label: "פעולות ניפוח", value: inflate },
        { label: "יציבות סופית", value: `${stability}%` },
      ],
    });
  };

  return (
    <section className="mx-auto flex min-h-screen max-w-[1280px] flex-col px-6 pb-24 pt-32">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="dala-label">גובה בלי קרקע</div>
          <p className="mt-2 text-sm text-ash">פעולות: {total}/20</p>
        </div>
        <SoftButton variant="ghost" onClick={finish}>לדלג לרפלקציה</SoftButton>
      </div>

      <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1fr_.8fr]">
        <div className="relative mx-auto flex h-[520px] w-full max-w-xl items-end justify-center overflow-hidden">
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="absolute h-2 w-2 rounded-full bg-mist/60 transition-all"
              style={{
                left: `${12 + (i % 7) * 12 + (inflate * (i % 2 ? -1 : 1))}%`,
                bottom: `${70 + Math.floor(i / 7) * 90 + build * 2}%`,
                opacity: build > inflate ? 0.75 : 0.26,
              }}
            />
          ))}
          <div
            className="relative w-36 rounded-t-[24px] border border-verdant/70 bg-transparent transition-all duration-300"
            style={{ height: `${Math.min(430, height)}px`, boxShadow: inflate > build ? "0 0 40px rgba(128,82,255,.22)" : "none" }}
          >
            {Array.from({ length: inflate }).map((_, i) => (
              <span key={i} className="absolute h-8 w-px rotate-12 bg-saffron/60" style={{ left: `${20 + (i * 17) % 70}%`, top: `${30 + (i * 31) % 70}%` }} />
            ))}
          </div>
        </div>
        <div>
          <h2 className="void-title text-[54px] text-white">הגביהו את הצורה.</h2>
          <p className="void-body mt-6">בנייה מוסיפה יסוד. ניפוח מוסיף גובה מהר, אבל גם מתח.</p>
          <div className="mt-10 flex flex-wrap gap-5">
            <SoftButton disabled={total >= 20} onClick={() => setBuild((value) => value + 1)}>לבנות</SoftButton>
            <SoftButton variant="ghost" disabled={total >= 20} onClick={() => setInflate((value) => value + 1)}>לנפח</SoftButton>
          </div>
          {total >= 20 && <SoftButton className="mt-8" onClick={finish}>להביט במה שנוצר</SoftButton>}
        </div>
      </div>
    </section>
  );
}
