"use client";
import { useAtomValue, useSetAtom } from "jotai";
import { hasDarkReader, hasFinishedIntro, persistedGambleCount, hasReached700GambleCount } from "@/store";
import { gamblecoreIntro, gamblecoreIntro2, gamblecoreIntro3, gamblecoreIntro4, gamblecoreIntro5, gamblecoreIntro6 } from "@/assets/videos";
import { useEffect, useRef } from "react";

export default function IntroVideo() {
  const isDarkReaderActive = useAtomValue(hasDarkReader);
  const setHasFinishedIntro = useSetAtom(hasFinishedIntro);
  const count = useAtomValue(persistedGambleCount);
  const YoutubeVideoOpened = useAtomValue(hasReached700GambleCount);
  const setYoutubeVideoOpened = useSetAtom(hasReached700GambleCount);
  const hasWatchedFinalIntroVideoThisSession = useRef(false);

  const getIntroVideo = () => {
    if (YoutubeVideoOpened) {
      return gamblecoreIntro; // After reaching 700+, always show the original intro
    }

    switch (true) {
      case count >= 500:
        return gamblecoreIntro6;
      case count >= 400:
        return gamblecoreIntro5;
      case count >= 300:
        return gamblecoreIntro4;
      case count >= 200:
        return gamblecoreIntro3;
      case count >= 100:
        return gamblecoreIntro2;
      default:
        return gamblecoreIntro;
    }
  };

  const selectedVideo = getIntroVideo();

  useEffect(() => {
    const hasOpened = localStorage.getItem("hasReached700GambleCount");
    if (count >= 700 && hasOpened !== "true" && !hasWatchedFinalIntroVideoThisSession.current) {
      hasWatchedFinalIntroVideoThisSession.current = true;
      localStorage.setItem("hasReached700GambleCount", "true");
      setYoutubeVideoOpened(true);
      window.open("https://www.youtube.com/watch?v=qrxQZ2NKkVo&pp=ygUMZ2FtYmxlY29yZSA3", "_blank");
    }
  }, [count, setYoutubeVideoOpened]);

  // When the intro video ends...
  const handleVideoEnd = () => {
    setHasFinishedIntro(true);
    console.log("> Intro video ended");
  };

  return (
    <section id="intro-video" className={`flex h-full w-full items-center justify-center`}>
      <video src={selectedVideo} autoPlay onEnded={handleVideoEnd} preload="auto" className={`w-full md:w-3/5 h-auto ${isDarkReaderActive ? "invert hue-rotate-180" : ""}`} />
    </section>
  );
}