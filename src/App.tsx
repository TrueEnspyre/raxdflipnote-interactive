"use client";
import { useEffect, useRef } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { hasStartedGambling, hasFinishedIntro, userLastSeen, gambleCount, spinnerShownAt, hasDarkReader } from "@/store";
import { useDarkReader } from "@/hooks/useDarkReader";
import { useVideoPreload } from "@/hooks/useVideoPreload";
import { OnlineStatusIcon } from "@/components/OnlineStatusIcon";

import LandingPage from "@/screens/LandingPage";
import IntroVideo from "@/screens/IntroVideo";
import GambleCore from "@/screens/GambleCore";
import { gamblecoreLoop, offlineIcon } from "@/assets/videos";

export default function App() {
  const hasInitiatedGambling = useAtomValue(hasStartedGambling);
  const hasFinishedIntroValue = useAtomValue(hasFinishedIntro);
  const count = useAtomValue(gambleCount);
  const setUserLastSeen = useSetAtom(userLastSeen);
  const currentSpinnerShownAt = useAtomValue(spinnerShownAt);
  const hasInitiallyMounted = useRef(false);
  const isDarkReaderActive = useAtomValue(hasDarkReader)

  useDarkReader(); // Initialize Dark Reader detection
  useVideoPreload({ videoSources: [gamblecoreLoop, offlineIcon] }); // Preload videos

  useEffect(() => {
    if (!hasInitiallyMounted.current) {
      hasInitiallyMounted.current = true;

      console.log("LET'S GO GAMBLING!!!");
      console.log("An interactive gambling experience based on raxdflipnote's short, 'gamblecore' (https://youtu.be/IPFiKEm-oNI?si=4btLgRXz5lIfVqVX)'");
      console.log("Surely there's a message to be found here somewhere, right?");

      const loadTime = new Date().toISOString();
      setUserLastSeen(loadTime); // Mark the exact time the user loaded the app
      console.log("> User wanted to gamble at:", new Date(loadTime).toLocaleString());
    }
  }, [setUserLastSeen, count, currentSpinnerShownAt]);

  return (
    <main id="app" className={`${isDarkReaderActive && "bg-[#000000]"} relative flex h-dvh w-dvw flex-col justify-center gap-2 overflow-hidden font-roboto md:h-screen md:w-screen`}>
      {/* Online Status Indicator - Top Left */}
      <OnlineStatusIcon className="absolute top-10 left-5 z-50 h-20 w-20 " />

      {!hasInitiatedGambling && <LandingPage />}
      {hasInitiatedGambling && !hasFinishedIntroValue && <IntroVideo />}
      {hasFinishedIntroValue && <GambleCore />}
    </main>
  );
}
