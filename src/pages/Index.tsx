import { AppLayout } from "@/components/AppLayout";
import { ExperienceCard } from "@/components/ExperienceCard";
import { ParticleBackground } from "@/components/ParticleBackground";
import { SoftButton } from "@/components/SoftButton";
import { GAMES } from "@/lib/games";
import { GamePreview } from "@/components/GamePreview";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#experiences") {
      document.getElementById("experiences")?.scrollIntoView({ behavior: "smooth" });
    }
    if (location.hash === "#about") {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <AppLayout>
      <section className="relative isolate min-h-screen overflow-hidden bg-void">
        <ParticleBackground density={95} />
        <div className="relative mx-auto grid min-h-screen max-w-[1280px] items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-[1.05fr_.95fr]">
          <div className="max-w-3xl">
            <div className="dala-label animate-fade-in-slow">אינטרוספקציה · אמנות אינטראקטיבית · פסיכולוגיה</div>
            <h1 className="void-title mt-6 text-[72px] text-ivory sm:text-[113px] lg:text-[132px] animate-fade-in">
              <span className="text-gradient">INNERPLAY</span>
            </h1>
            <p className="mt-7 max-w-xl font-display text-[30px] font-normal leading-tight tracking-[-0.04em] text-ivory sm:text-[42px] animate-fade-in" style={{ animationDelay: "120ms" }}>
              משחקים קצרים לחוויות פנימיות גדולות
            </p>
            <p className="void-body mt-8 max-w-[520px] animate-fade-in" style={{ animationDelay: "240ms" }}>
              בחר חוויה קצרה. שחק רגע. בסוף תופיע שאלה שאולי תישאר איתך קצת יותר.
            </p>
            <div className="mt-10 animate-fade-in" style={{ animationDelay: "360ms" }}>
              <SoftButton onClick={() => document.getElementById("experiences")?.scrollIntoView({ behavior: "smooth" })}>
                להתחיל
              </SoftButton>
            </div>
          </div>

          <div className="relative min-h-[360px] lg:min-h-[640px]">
            <div className="absolute inset-0 rounded-full bg-iris/10 blur-[120px]" />
            <ParticleBackground density={420} constellation className="opacity-95" />
          </div>
        </div>
      </section>

      <section id="experiences" className="relative mx-auto max-w-[1280px] px-6 py-24 sm:py-32">
        <div className="mb-16 grid gap-8 lg:grid-cols-[.8fr_1fr]">
          <div>
            <div className="dala-label">חמש חוויות</div>
            <h2 className="void-title mt-4 text-[56px] text-ivory sm:text-[78px]">גלריית החוויות</h2>
          </div>
          <p className="void-body max-w-xl lg:pt-8">
            כל חוויה מתרגמת תופעה פנימית מופשטת לפעולה קצרה. משחקים תחילה, מבינים אחר כך.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((g, i) => (
            <ExperienceCard key={g.id} game={g} index={i} preview={<GamePreview id={g.id} />} />
          ))}
        </div>

        <p className="mx-auto mt-20 max-w-xl text-center text-sm font-light leading-relaxed text-ash">
          החוויות באתר אינן טיפול פסיכולוגי ואינן תחליף לייעוץ מקצועי. אם חוויה מסוימת מציפה אותך, מותר לעצור, לצאת, או לחזור בזמן אחר.
        </p>
      </section>

      <section id="about" className="relative mx-auto grid max-w-[1280px] gap-10 px-6 py-24 sm:py-32 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <div className="dala-label">על הפרויקט</div>
          <h2 className="void-title mt-4 text-[56px] text-ivory sm:text-[78px]">פסיכולוגיה כמרחב משחק.</h2>
        </div>
        <div className="space-y-6 lg:pt-8">
          <p className="void-body">
            INNERPLAY הוא ניסוי קטן בחיבור בין פסיכולוגיה, משחקיות ואמנות אינטראקטיבית. כל חוויה מתרגמת תופעה פנימית מופשטת לפעולה קצרה: לגרור, לבחור, לשאת, להצדיק, להתבונן.
          </p>
          <p className="void-body">
            המטרה אינה לאבחן או לטפל, אלא לפתוח רגע של אינטרוספקציה. קודם היד זזה, אחר כך המחשבה מצטרפת.
          </p>
        </div>
      </section>
    </AppLayout>
  );
};

export default Index;
