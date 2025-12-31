"use client";
import { useRef } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { gambleCount, resetCount, hasDarkReader } from "@/store";

export function ResetCountDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = useAtomValue(gambleCount);
  const triggerResetCount = useSetAtom(resetCount);
  const isDarkReaderActive = useAtomValue(hasDarkReader);

  if (count < 7) {
    return null; // Don't show reset button if count is below 7
  }

  const openDialog = () => {
    dialogRef.current?.showModal();
  };

  const handleConfirm = () => {
    triggerResetCount();
    dialogRef.current?.close();
  };

  const handleCancel = () => {
    dialogRef.current?.close();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialogElement = dialogRef.current;
    if (dialogElement && e.target === dialogElement) {
      dialogElement.close();
    }
  };

  return (
    <>
      <button
        onClick={openDialog}
        className={`${
          isDarkReaderActive ? "text-red-300 hover:text-red-400" : "text-red-500 hover:text-red-600"
        } underline  hover:cursor-pointer  transition-colors text-sm md:text-md`}>
        Reset
      </button>

      <dialog
        ref={dialogRef}
        onClick={handleBackdropClick}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 backdrop:bg-black/30 backdrop:bg-opacity-50 text-center max-w-sm w-11/12 rounded-lg">
        <p className="text-lg md:text-xl mb-6">Are you sure you want to reset your progress?</p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center text-white">
          <button onClick={handleConfirm} className="px-5 py-3 rounded-sm bg-red-500 hover:cursor-pointer transition-colors text-base">
            Yes, let's run it back!
          </button>
          <button onClick={handleCancel} className="px-5 py-3 rounded-sm bg-green-500 hover:cursor-pointer transition-colors text-base">
            No, keep gambling!
          </button>
        </div>
      </dialog>
    </>
  );
}
