import { languages, type Language } from "@/config/languages";
import { BullBounceLegalLinks } from "./BullBounceLegalLinks";
import { Copyright } from "./Copyright";
import { InstagramLink } from "./InstagramLink";

export function Footer({ mode, language, showJuice }: { showJuice?: boolean; mode: "flow" | "viewport"; language: Language }) {
  const copyright = <Copyright buildYear={new Date().getFullYear()} rights={languages[language].copyright} />;
  return (
    <footer className="site-footer flex items-center justify-between" data-mode={mode}>
      {showJuice ? (
        <div>
          {copyright}
          <div className="flex flex-wrap items-center gap-x-4 text-sm">
            <span>Juice Jam 3D</span>
            <BullBounceLegalLinks language={language} juice />
          </div>
        </div>
      ) : copyright}
      <InstagramLink />
    </footer>
  );
}
