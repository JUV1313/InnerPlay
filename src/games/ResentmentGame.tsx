import { useState } from "react";
import type { Reflection } from "@/components/ReflectionScreen";
import { SoftButton } from "@/components/SoftButton";

const events = ["הודעה שלא נענתה", "מבט קצר", "בדיחה לא ברורה", "איחור", "שתיקה", "ניסוח חד", "הבטחה שנשכחה", "דלת שנסגרה"];

type Counts = { reopen: number; shelf: number; release: number; filter: number };

export function ResentmentGame({ onComplete }: { onComplete: (reflection: Reflection) => void }) {
  const [index, setIndex] = useState(0);
  const [counts, setCounts] = useState<Counts>({ reopen: 0, shelf: 0, release: 0, filter: 0 });

  const finish = (next = counts) => {
    const { reopen, shelf, release, filter } = next;
    const title = reopen >= Math.max(shelf, release)
      ? "הפגיעה נעשתה גדולה יותר בכל פתיחה"
      : release >= Math.max(reopen, shelf)
        ? "לא הכול קיבל הכרעה"
        : shelf >= Math.max(reopen, release)
          ? "נשמר בצד, אבל לא נעלם"
          : "בין צדק למשקל";
    const text = reopen >= Math.max(shelf, release)
      ? "כל פתיחה נתנה רגע של בהירות, אבל גם צבעה את הסימנים הבאים. לפעמים טינה לא רק שומרת את העבר, היא מלמדת את העתיד להיראות עוין."
      : release >= Math.max(reopen, shelf)
        ? "שחררת חלק מהסימנים בלי לפתור אותם לגמרי. לפעמים ויתור על פתיחה חוזרת אינו אומר שהפגיעה לא הייתה קיימת."
        : shelf >= Math.max(reopen, release)
          ? "הנחת דברים בצד. הם הפסיקו לגדול, אבל נשארו במרחב ותפסו משקל."
          : "נעת בין הצורך להבין, להחזיק ולשחרר. זה המתח של הרבה פגיעות אנושיות.";
    onComplete({
      title,
      text,
      stats: [
        { label: "פתיחות מחדש", value: reopen },
        { label: "נשמרו בצד", value: shelf },
        { label: "שוחררו", value: release },
        { label: "מסנן החשד", value: `${Math.min(100, filter)}%` },
      ],
    });
  };

  const act = (type: "reopen" | "shelf" | "release") => {
    const next = {
      ...counts,
      [type]: counts[type] + 1,
      filter: Math.max(0, counts.filter + (type === "reopen" ? 16 : type === "shelf" ? 7 : -10)),
    };
    setCounts(next);
    if (index + 1 >= events.length) finish(next);
    else setIndex((value) => value + 1);
  };

  const current = events[index];

  return (
    <section className="mx-auto flex min-h-screen max-w-[1280px] flex-col px-6 pb-24 pt-32">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="dala-label">פנקס העוולות</div>
          <p className="mt-2 text-sm text-ash">סימן {index + 1}/8 · מסנן חשד {Math.min(100, counts.filter)}%</p>
        </div>
        <SoftButton variant="ghost" onClick={() => finish()}>לדלג לרפלקציה</SoftButton>
      </div>

      <div className="grid flex-1 items-center gap-14 lg:grid-cols-[1fr_.9fr]">
        <div className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center">
          {Array.from({ length: counts.reopen + counts.shelf + 7 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full border border-saffron/40"
              style={{
                width: `${20 + ((i * 13) % 58)}px`,
                height: `${20 + ((i * 13) % 58)}px`,
                left: `${8 + ((i * 29) % 84)}%`,
                top: `${10 + ((i * 37) % 78)}%`,
                opacity: 0.14 + counts.filter / 240,
              }}
            />
          ))}
          <div className="floating-card max-w-sm p-10 text-center">
            <div className="text-xs text-ash">אירוע עמום</div>
            <div className="void-title mt-5 text-[52px] leading-none text-white">{current}</div>
          </div>
        </div>
        <div>
          <h2 className="void-title text-[54px] text-white">בחר במה להחזיק.</h2>
          <p className="void-body mt-6">כל פעולה משנה מעט את האופן שבו הסימן הבא ייראה.</p>
          <div className="mt-10 flex flex-wrap gap-5">
            <SoftButton onClick={() => act("reopen")}>לפתוח שוב</SoftButton>
            <SoftButton variant="ghost" onClick={() => act("shelf")}>לשמור בצד</SoftButton>
            <SoftButton variant="ghost" onClick={() => act("release")}>לשחרר</SoftButton>
          </div>
        </div>
      </div>
    </section>
  );
}
