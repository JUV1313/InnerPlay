import type { PropsWithChildren } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { SoftButton } from "@/components/SoftButton";

function LogoMark() {
  return (
    <span aria-hidden="true" className="relative inline-flex h-5 w-5 items-center justify-center">
      <svg viewBox="0 0 28 28" className="h-5 w-5 overflow-visible">
        <path d="M3 23 L13 3 L25 22 Z" fill="#8052ff" />
        <path d="M13 3 L25 22 L15 18 Z" fill="#15846e" opacity="0.9" />
        <circle cx="13" cy="14" r="2" fill="#ffb829" />
      </svg>
    </span>
  );
}

export function AppLayout({ children }: PropsWithChildren) {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToExperiences = () => {
    if (location.pathname !== "/") {
      navigate("/#experiences");
      return;
    }
    document.getElementById("experiences")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    if (location.pathname !== "/") {
      navigate("/#about");
      return;
    }
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-void text-ivory">
      <header className="fixed inset-x-0 top-0 z-50 bg-void/80">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5">
          <Link to="/" className="focus-ring flex items-center gap-3 rounded-full" aria-label="INNERPLAY home">
            <LogoMark />
            <span className="font-display text-sm font-semibold tracking-[0.025em] text-ivory">INNERPLAY</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-semibold tracking-[0.025em] text-ash md:flex">
            <button className="ghost-link focus-ring rounded-full" onClick={scrollToExperiences}>חוויות</button>
            <button className="ghost-link focus-ring rounded-full" onClick={scrollToAbout}>על הפרויקט</button>
            <Link className="ghost-link focus-ring rounded-full" to="/">התחלה מחדש</Link>
          </nav>

          <SoftButton className="hidden md:inline-flex" onClick={scrollToExperiences}>להתחיל</SoftButton>
          <button
            className="ghost-link focus-ring rounded-full text-sm md:hidden"
            onClick={scrollToExperiences}
          >
            חוויות
          </button>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
