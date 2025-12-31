"use client";
import { useAtomValue } from "jotai";
import { hasDarkReader } from "@/store";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { offlineIcon } from "@/assets/videos";

export function OnlineStatusIcon({ className = "", showWhenOnline = false }: { className?: string; showWhenOnline?: boolean }) {
  const { isOnline, isConnectedNoInternet } = useOnlineStatus();
  const isDarkReaderActive = useAtomValue(hasDarkReader);
  const shouldShow = showWhenOnline || !isOnline;

  const getColorFilter = () => {
    if (isOnline) {
      return "hue-rotate-90"; // Green
    } else if (isConnectedNoInternet) {
      return "hue-rotate-[30deg]"; // Yellow/Orange
    }
    return "";
  };

  if (!shouldShow) {
    return null;
  }

  return (
    <div className={`mix-blend-multiply ${className}`}>
      <video src={offlineIcon} autoPlay loop muted className={`object-contain ${getColorFilter()} ${isDarkReaderActive ? "invert hue-rotate-180" : ""}`} />
    </div>
  );
}
