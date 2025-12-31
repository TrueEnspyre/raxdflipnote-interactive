"use client";
import { useState, useRef, useEffect } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { hasDarkReader, hasGambleOutcomeVideoStarted, persistedGambleCount, spinnerShownAt, incrementGambleCountTrigger } from "@/store";

import { GambleCounter } from "@/components/GambleCounter";
import { GambleButton } from "@/components/GambleButton";
import { ResetCountDialog } from "@/components/ResetCountDialog";
import { gamblecoreLoop, gamblecoreOutcome1 } from "@/assets/videos";

export default function GambleCore() {
  const isDarkReaderActive = useAtomValue(hasDarkReader);
  const isOutcomeVideoPlaying = useAtomValue(hasGambleOutcomeVideoStarted);
  const setHasGambleOutcomeVideoStarted = useSetAtom(hasGambleOutcomeVideoStarted);
  const incrementGambleCount = useSetAtom(incrementGambleCountTrigger);
  const count = useAtomValue(persistedGambleCount);
  const currentSpinnerShownAt = useAtomValue(spinnerShownAt);
  const setSpinnerShownAt = useSetAtom(spinnerShownAt);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [currentOutcomeVideo, setCurrentOutcomeVideo] = useState<string>(gamblecoreOutcome1);
  const outcomeVideoRef = useRef<HTMLVideoElement>(null);
  const loopVideoRef = useRef<HTMLVideoElement>(null);

  // Check if spinner should be flagged when component mounts or count changes
  useEffect(() => {
    if (count >= 200 && currentSpinnerShownAt === null) {
      const rightNow = new Date().toISOString();
      setSpinnerShownAt(rightNow);
    }
  }, [count, currentSpinnerShownAt, setSpinnerShownAt]);

  // Randomly select outcome video when gambling starts
  useEffect(() => {
    if (isOutcomeVideoPlaying) {
      const outcomeVideos = [gamblecoreOutcome1];
      const randomVideo = outcomeVideos[Math.floor(Math.random() * outcomeVideos.length)];
      setCurrentOutcomeVideo(randomVideo);

      loopVideoRef.current?.pause();

      // Reset and play outcome video after a short delay to make sure that it's loaded
      setTimeout(() => {
        if (outcomeVideoRef.current) {
          outcomeVideoRef.current.currentTime = 0;
          outcomeVideoRef.current.play().catch((error) => {
            console.error("> Error starting gambling machine video:", error);
          });
        }
      }, 100);
    }
  }, [isOutcomeVideoPlaying]);

  const handleOutcomeVideoEnd = () => {
    if (outcomeVideoRef.current) {
      outcomeVideoRef.current.currentTime = 0; // Reset video time to 0 immediately
    }

    setHasGambleOutcomeVideoStarted(false);

    // Resume loop video
    loopVideoRef.current?.play().catch((error) => {
      console.error("> Error turning back on gambling machine:", error);
    });
  };

  return (
    <section id="gamble-core" className={`absolute inset-0 flex h-full w-full items-center justify-center`}>
      {/* Gamble Counter */}
      <GambleCounter className={`absolute top-6 left-0 right-0 px-4 text-center z-30 ${isVideoLoaded ? "block" : "hidden"}`} />

      {/* Outcome Video, overlaid above loop video */}
      <div className={`absolute inset-0 flex items-center justify-center z-20 pointer-events-none ${isOutcomeVideoPlaying ? "" : "hidden"}`}>
        <video
          ref={outcomeVideoRef}
          src={currentOutcomeVideo}
          preload="auto"
          onEnded={handleOutcomeVideoEnd}
          className={`w-full md:w-3/5 h-auto ${isDarkReaderActive ? "invert hue-rotate-180" : ""}`}></video>
      </div>

      {/* Loop Video - Clickable Part */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <video
          ref={loopVideoRef}
          src={gamblecoreLoop}
          autoPlay
          loop
          muted
          preload="auto"
          onLoadedData={() => setIsVideoLoaded(true)}
          onClick={() => !isOutcomeVideoPlaying && incrementGambleCount()}
          className={`w-full md:w-3/5 h-auto ${isOutcomeVideoPlaying ? "pointer-events-none" : "pointer-events-auto cursor-pointer"} ${
            isDarkReaderActive ? "invert hue-rotate-180" : ""
          }`}></video>
      </div>

      {/* Gamble Button */}
      <GambleButton className={`absolute bottom-6 left-0 right-0 flex justify-center px-4 z-30 ${isVideoLoaded ? "flex" : "hidden"}`} />

      {/* Reset Button with Dialog */}
      <div className="absolute right-5 bottom-6 z-30">
        <ResetCountDialog />
      </div>
    </section>
  );
}
