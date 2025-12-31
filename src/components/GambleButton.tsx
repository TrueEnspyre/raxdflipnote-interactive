"use client";
import { useEffect, useRef, useState } from "react";
import { useSetAtom, useAtomValue } from "jotai";
import { hasGambleOutcomeVideoStarted, incrementGambleCountTrigger } from "@/store";

type GambleButtonProps = {
  className?: string;
};

export function GambleButton({ className = "" }: GambleButtonProps) {
  const incrementGambleCount = useSetAtom(incrementGambleCountTrigger);
  const isOutcomeVideoPlaying = useAtomValue(hasGambleOutcomeVideoStarted);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isSpacebarHeld, setIsSpacebarHeld] = useState(false);

  const handleGamble = () => {
    incrementGambleCount();
  };

  // For the spacebar button: focus button on press, scale on hold, and increment on release
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space" && !isOutcomeVideoPlaying && !event.repeat) {
        event.preventDefault();
        buttonRef.current?.focus();
        setIsSpacebarHeld(true);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code === "Space" && !isOutcomeVideoPlaying) {
        event.preventDefault();
        incrementGambleCount();
        setIsSpacebarHeld(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isOutcomeVideoPlaying, incrementGambleCount]);

  return (
    <div className={className}>
      <button
        ref={buttonRef}
        onClick={handleGamble}
        disabled={isOutcomeVideoPlaying}
        className={`gamble-button relative px-8 py-3 text-3xl uppercase font-bold opacity-80 tracking-wider transition-transform duration-200 ${
          isSpacebarHeld ? "scale-95" : ""
        } ${isOutcomeVideoPlaying ? "" : "active:scale-95"}`}
      >
        <span className="">Gamble</span>
        <div className="gamble-button-glow"></div>
      </button>
    </div>
  );
}