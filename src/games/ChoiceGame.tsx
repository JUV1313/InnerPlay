import { useRef, useState } from "react";
import type { Reflection } from "@/components/ReflectionScreen";
import { SoftButton } from "@/components/SoftButton";

const pairs = [
  ["חלון", "דלת"],
  ["שקט", "מרחק"],
  ["עומק", "בהירות"],
  ["שורש", "כנף"],
  ["אור רך", "צל יציב"],
];
const reasons = ["זה הרגיש מדויק יותר.", "זה שמר על כיוון.", "זה החזיק יותר עומק.", "זה היה ברור בלי לצעוק."];

export function ChoiceGame({ onComplete }: { onComplete: (reflection: Reflection) => void }) {
  const [round, setRound] = useState(0);
  const [chosen, setChosen] = useState<string[]>([]);
  const [slow, setSlow] = useState(0);
  const startRef = useRef(Date.now());

  const choose = (option: string) => {
    const elapsed = Date.now() - startRef.current;
    if (elapsed > 2200) setSlow((value) => value + 1);
    setChosen((value) => [...value, option]);
    window.setTimeout(() => {
      if (round + 1 >= pairs.length) finish([...chosen, option], slow + (elapsed > 2200 ? 1 : 0));
      else {
        setRound((value) => value + 1);
        startRef.current = Date.now();
      }
    }, 700);
  };

  const finish = (choices = chosen, slowCount = slow) => {
    const fast = choices.length - slowCount;
    onComplete({
      title: "הסיבה הגיעה אחרי הצעד",
      text: fast >= 4
        ? "בחרת מהר, ואז העולם התחיל להסביר למה הבחירה הייתה נכונה. לפעמים הפעולה מגיעה לפני הסיפור."
        : slowCount >= 3
          ? "התעכבת לפני הבחירה, אבל גם אחריה העולם התחיל להדגיש את מה שבחרת ולהחליש את מה שלא."
          : "נעזרת גם בתחושה וגם בהסבר. אחר כך ההסבר התחיל לסדר את הזירה מחדש.",
      stats: [
        { label: "בחירות מהירות", value: `${fast}/5` },
        { label: "בחירות שהתעכבת בהן", value: slowCount },
        { label: "סיפורים שנוצרו", value: choices.length },
      ],
    });
  };

  const current = pairs[round];
  const lastChoice = chosen[chosen.length - 1];

  return (
    <section className="mx-auto flex min-h-screen max-w-[1280px] flex-col justify-center px-6 pb-24 pt-32">
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="dala-label">בחרתי, לכן צדקתי</div>
          <p className="mt-2 text-sm text-ash">סיבוב {round + 1}/5</p>
        </div>
        <SoftButton variant="ghost" onClick={() => finish()}>לדלג לרפלקציה</SoftButton>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {current.map((option) => {
          const isChosen = lastChoice === option;
          const someChosen = Boolean(lastChoice) && chosen.length === round + 1;
          return (
            <button
              key={option}
              onClick={() => !someChosen && choose(option)}
              className={`focus-ring floating-card min-h-[300px] p-10 text-right transition duration-500 ${isChosen ? "scale-[1.02] text-white" : someChosen ? "opacity-35 grayscale" : "hover:scale-[1.01]"}`}
            >
              <div className="void-title text-[58px]">{option}</div>
              <p className="mt-8 text-sm text-mist">{isChosen ? reasons[round % reasons.length] : ""}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
