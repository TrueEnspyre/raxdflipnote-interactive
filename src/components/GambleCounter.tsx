import { useAtomValue } from "jotai";
import { motion, AnimatePresence } from "motion/react";
import { gambleCount, shouldShowSpinner, hasDarkReader } from "@/store";

import refreshWhite from "@/assets/refresh-white.svg";
import refreshBlack from "@/assets/refresh-black.svg";

export function GambleCounter({ className = "" }: { className?: string }) {
  const isDarkReaderActive = useAtomValue(hasDarkReader);
  const count = useAtomValue(gambleCount);
  const showCount = count >= 7;
  const showSpinner = useAtomValue(shouldShowSpinner);

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {showSpinner ? (
          <motion.div
            onClick={() => window.location.reload()}
            key="spinner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center gap-2 cursor-pointer">
            <div className="flex items-center justify-center text-base leading-7 md:text-lg md:leading-8">
              <img src={isDarkReaderActive ? refreshWhite : refreshBlack} alt="Refresh" className="animate-spin h-6 w-6 md:h-7 md:w-7" />
            </div>
          </motion.div>
        ) : showCount ? (
          <motion.div
            key="count"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center gap-2">
            <p className="text-base leading-7 md:text-lg md:leading-8">Gamble count: {count}</p>
            {isDarkReaderActive && <p className="text-xs md:text-sm text-[#7fbeff] opacity-75">Don't let eye strain stop you from gambling!</p>}          </motion.div>
        ) : (
          <motion.div
            key="instructions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center gap-2">
            <p className="text-base leading-7 md:text-lg md:leading-8">
              To gamble, click the gambling machine, press <span className="rounded-sm bg-zinc-700 p-1 font-bold text-white">&nbsp;[Spacebar]&nbsp;</span> or click the shiny button
              below.
            </p>
            {isDarkReaderActive && <p className="text-xs md:text-sm text-[#7fbeff] opacity-75">Don't let eye strain stop you from gambling!</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
