import { useNavigate, useParams } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";
import { EntryScreen } from "@/components/EntryScreen";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Reflection, ReflectionScreen } from "@/components/ReflectionScreen";
import { getGame } from "@/lib/games";
import { useState } from "react";
import { AbsenceGame } from "@/games/AbsenceGame";
import { SpotlightGame } from "@/games/SpotlightGame";
import { ChoiceGame } from "@/games/ChoiceGame";
import { PrideGame } from "@/games/PrideGame";
import { ResentmentGame } from "@/games/ResentmentGame";

export default function ExperiencePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const game = getGame(id);
  const [phase, setPhase] = useState<"entry" | "play" | "reflection">("entry");
  const [reflection, setReflection] = useState<Reflection | null>(null);

  const onComplete = (nextReflection: Reflection) => {
    setReflection(nextReflection);
    setPhase("reflection");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const replay = () => {
    setReflection(null);
    setPhase("entry");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => navigate("/#experiences");

  return (
    <AppLayout>
      <div className="relative min-h-screen overflow-hidden bg-void">
        <ParticleBackground density={80} />
        <div className="relative">
          {phase === "entry" && <EntryScreen game={game} onStart={() => setPhase("play")} onBack={back} />}
          {phase === "play" && game.id === "absence" && <AbsenceGame onComplete={onComplete} />}
          {phase === "play" && game.id === "spotlight" && <SpotlightGame onComplete={onComplete} />}
          {phase === "play" && game.id === "choice" && <ChoiceGame onComplete={onComplete} />}
          {phase === "play" && game.id === "pride" && <PrideGame onComplete={onComplete} />}
          {phase === "play" && game.id === "resentment" && <ResentmentGame onComplete={onComplete} />}
          {phase === "reflection" && reflection && (
            <ReflectionScreen game={game} reflection={reflection} onReplay={replay} onBack={back} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}
