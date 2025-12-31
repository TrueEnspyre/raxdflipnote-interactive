import { type WritableAtom } from "jotai";

export function createResetCount(
  get: any,
  set: any,
  persistedGambleCount: WritableAtom<number, [number], void>,
  displayGambleCount: WritableAtom<number, [number], void>,
  spinnerShownAt: WritableAtom<string | null, [string | null], void>
) {
  return () => {
    const currentCount = get(persistedGambleCount);

    if (currentCount <= 0) {
      set(persistedGambleCount, 0);
      set(displayGambleCount, 0);
      return;
    }

    set(persistedGambleCount, 0); // Immediately set persisted to 0. This writes to localStorage once
    set(displayGambleCount, currentCount); // Set display count to current value for animation

    // Reset spinner flag
    if (currentCount >= 200) {
      set(spinnerShownAt, null);
    }

    let count = currentCount;

    const decrementInterval = setInterval(() => {
      // Decrement by a percentage of the remaining count
      // Minimum decrement of 1 to ensure it reaches 0
      const decrementAmount = Math.max(1, Math.ceil(count * 0.08)); // 8% of remaining count

      count = Math.max(0, count - decrementAmount);
      set(displayGambleCount, count);

      if (count <= 0) {
        clearInterval(decrementInterval);
        set(displayGambleCount, 0); // Reset to use persisted value
        console.log("> Aw shit, here we go again.");
      }
    }, 20);
  };
}
