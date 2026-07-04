import { useState } from "react";
import type { Reflection } from "@/components/ReflectionScreen";
import { SoftButton } from "@/components/SoftButton";

const fragments = ["קול", "ריח", "בדיחה", "תאריך", "מקום", "הרגל", "מבט", "שיר"];

export function AbsenceGame({ onComplete }: { onComplete: (reflection: Reflection) => void }) {
  const [available, setAvailable] = useState(fragments);
  const [selected, setSelected] = useState<string | null>(null);
  const [placed, setPlaced] = useState<string[]>([]);
  const [centerAttempts, setCenterAttempts] = useState(0);
  const [pulse, setPulse] = useState(false);

  const rejectCenter = () => {
    if (!selected) return;
    setCenterAttempts((value) => value + 1);
    setPulse(true);
    window.setTimeout(() => setPulse(false), 480);
  };

  const placeOrbit = () => {
    if (!selected || placed.length >= 5) return;
    setPlaced((value) => [...value, selected]);
    setAvailable((value) => value.filter((fragment) => fragment !== selected));
    setSelected(null);
  };

  const finish = () => {
    const manyCenter = centerAttempts >= 3;
    const mostlyOrbit = centerAttempts <= 1;
    onComplete({
      title: manyCenter ? "המרכז נשאר ריק" : mostlyOrbit ? "נבנה מסלול סביב החסר" : "בין סגירה לנשיאה",
      text: manyCenter
        ? "ניסית לסגור את החסר. הוא לא נסגר. כשהתחלת לבנות סביבו, המרחב נרגע."
        : mostlyOrbit
          ? "לא מחקת את הריק. נתת לדברים מקום סביבו."
          : "נעת בין ניסיון לסגור לבין ניסיון לשאת. לפעמים זה בדיוק התהליך.",
      stats: [
        { label: "ניסיונות לסגור את המרכז", value: centerAttempts },
        { label: "שברים שקיבלו מקום סביבו", value: placed.length },
      ],
    });
  };

  return (
    <section className="mx-auto flex min-h-screen max-w-[1280px] flex-col px-6 pb-24 pt-32">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="dala-label">מסביב לחסר</div>
          <p className="mt-2 text-sm text-ash">צורה נבנית: {placed.length}/5</p>
        </div>
        <SoftButton variant="ghost" onClick={finish}>לדלג לרפלקציה</SoftButton>
      </div>

      <div className="grid flex-1 items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div className="space-y-4">
          <p className="text-sm text-mist">בחר שבר, ואז נסה את המרכז או את המסלול שסביבו.</p>
          <div className="flex flex-wrap gap-3">
            {available.map((fragment) => (
              <button
                key={fragment}
                onClick={() => setSelected(fragment)}
                className={`focus-ring rounded-full px-5 py-3 text-sm transition ${selected === fragment ? "bg-iris text-white" : "bg-transparent text-mist ring-1 ring-white/10 hover:text-white"}`}
              >
                {fragment}
              </button>
            ))}
          </div>
          {centerAttempts >= 2 && <p className="text-sm text-saffron">אולי לא הכול נכנס פנימה.</p>}
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <button
            aria-label="המרכז הריק"
            onClick={rejectCenter}
            className={`focus-ring absolute left-1/2 top-1/2 z-10 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-1 ring-iris/45 ${pulse ? "animate-pulseVoid" : ""}`}
          >
            <span className="sr-only">לנסות להכניס למרכז</span>
          </button>

          <button
            aria-label="המסלול סביב החסר"
            onClick={placeOrbit}
            className="focus-ring absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15 text-transparent transition hover:border-iris/70"
          >
            להציב סביב החסר
          </button>

          {placed.map((fragment, i) => {
            const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(angle) * 36;
            const y = 50 + Math.sin(angle) * 36;
            return (
              <span
                key={fragment}
                className="absolute rounded-full bg-void px-4 py-2 text-sm text-white ring-1 ring-saffron/60"
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
              >
                {fragment}
              </span>
            );
          })}
        </div>
      </div>

      {placed.length >= 5 && (
        <div className="text-center">
          <SoftButton onClick={finish}>להביט במה שנוצר</SoftButton>
        </div>
      )}
    </section>
  );
}
