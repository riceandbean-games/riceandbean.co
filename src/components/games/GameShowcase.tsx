"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, type CSSProperties } from "react";
import { animation } from "@/config/animations";
import { brand } from "@/config/brand";
import type { Language } from "@/config/languages";
import { phoneStyle, type PhoneSide } from "@/config/phone";
import type { Game } from "@/data/games";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { BullBounceLegalLinks } from "@/components/layout/BullBounceLegalLinks";
import { PhoneMockup3D } from "./PhoneMockup3D";
import { StoreBadges } from "./StoreBadges";

const transition = { duration: animation.entrance, ease: animation.easing };

export function GameShowcase({ game, phoneSide, language }: { game: Game; phoneSide: PhoneSide; language: Language }) {
  const section = useRef<HTMLElement>(null);
  const revealed = useInView(section, { amount: animation.revealAmount, once: true });
  const visible = useInView(section);
  const reduceMotion = useReducedMotionPreference();
  const [entranceComplete, setEntranceComplete] = useState(false);
  const light = phoneSide === "left";
  const direction = light ? -1 : 1;
  const headingId = `game-${game.id}`;
  const colors = {
    backgroundColor: game.backgroundColor ?? (light ? brand.cream : brand.purple),
    color: game.textColor ?? (light ? brand.purple : brand.cream),
    "--game-accent": game.accentColor ?? (light ? brand.purple : brand.lime),
    "--reveal-time": `${animation.entrance}s`,
    "--reveal-easing": `cubic-bezier(${animation.easing.join(", ")})`,
  } as CSSProperties;
  const infoVariants = {
    hidden: { opacity: 0, x: -direction * animation.infoTravel },
    shown: { opacity: 1, x: 0 },
  };
  const showContent = revealed || reduceMotion;

  return (
    <section className="game-showcase" data-phone-side={phoneSide} ref={section} style={colors} aria-labelledby={headingId}>
      <div className="game-layout">
        <motion.div
          className="phone-entrance reveal-motion"
          initial="hidden"
          animate={showContent ? "shown" : "hidden"}
          variants={{
            hidden: { opacity: 0, x: direction * animation.phoneTravel, scale: animation.phoneScale },
            shown: { opacity: 1, x: 0, scale: 1 },
          }}
          transition={reduceMotion ? { duration: 0 } : transition}
          onAnimationComplete={(state) => {
            if (state === "shown") setEntranceComplete(true);
          }}
        >
          <div className="phone-scene" style={phoneStyle(phoneSide)} data-revealed={Boolean(showContent)}>
            <div className="phone-float" data-floating={Boolean(entranceComplete && visible && !reduceMotion)}>
              <PhoneMockup3D game={game} language={language} />
            </div>
          </div>
        </motion.div>
        <div className="game-information">
          <motion.h2 id={headingId} className="game-title reveal-motion" initial="hidden" animate={showContent ? "shown" : "hidden"} variants={infoVariants} transition={reduceMotion ? { duration: 0 } : { ...transition, delay: animation.infoDelay }}>
            {game.title}
          </motion.h2>
          <motion.div className="reveal-motion" initial="hidden" animate={showContent ? "shown" : "hidden"} variants={infoVariants} transition={reduceMotion ? { duration: 0 } : { ...transition, delay: animation.infoDelay + animation.storeStagger }}>
            <StoreBadges game={game} />
            {game.id === "juice-jam-3d" && <BullBounceLegalLinks language={language} juice />}
            {game.id === "bull-bounce" && <BullBounceLegalLinks language={language} />}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
