"use client";
import { useEffect } from "react";
import { useSetAtom, useAtomValue } from "jotai";
import { hasDarkReader } from "@/store";

export const useDarkReader = () => {
  const setHasDarkReader = useSetAtom(hasDarkReader);

  useEffect(() => {
    // Check if any Dark Reader related attributes exist
    const checkDarkReader = () => {
      const hasDarkReaderAttribute =
        document.documentElement.hasAttribute("data-darkreader-mode") ||
        document.documentElement.hasAttribute("data-darkreader-scheme") ||
        document.querySelector(".darkreader") !== null;

      setHasDarkReader(hasDarkReaderAttribute);
      hasDarkReaderAttribute && console.log("> Someone's using Dark Reader...");
    };

    checkDarkReader(); // Initial check

    // Observe for Dark Reader changes after page loaded
    const observer = new MutationObserver(checkDarkReader);
    observer.observe(document.documentElement, {
      attributes: true, // Watch for attribute changes
      subtree: true, // Checks inside <head> and <body>
      attributeFilter: ["data-darkreader-mode", "data-darkreader-scheme"], // Look for these attributes
      childList: true, // Watch for new elements being added
    });

    return () => observer.disconnect();
  }, [setHasDarkReader]);

  return useAtomValue(hasDarkReader);
};
