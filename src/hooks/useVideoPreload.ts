import { useEffect } from "react";

export function useVideoPreload({ videoSources }: { videoSources: string[] }) {
  useEffect(() => {
    const videoElements: HTMLVideoElement[] = [];

    videoSources.forEach((src) => {
      const video = document.createElement("video");
      video.src = src;
      video.preload = "auto";
      videoElements.push(video);
    });

    return () => {
      videoElements.forEach((video) => {
        video.src = "";
      });
    };
  }, [videoSources]);
}
