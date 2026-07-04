import { useState } from "react";

export function ScienceNote({ children }: { children: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-10 max-w-2xl">
      <button
        className="ghost-link focus-ring rounded-full text-sm font-semibold tracking-[0.025em]"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        {open ? "להסתיר עוגן רעיוני" : "עוגן רעיוני"}
      </button>
      {open && <p className="mt-4 text-sm font-light leading-relaxed text-mist">{children}</p>}
    </div>
  );
}
