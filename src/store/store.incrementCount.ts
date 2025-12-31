import { type WritableAtom } from "jotai";

export function createIncrementGambleCount(
  get: any,
  set: any,
  persistedGambleCount: WritableAtom<number, [number], void>,
  displayGambleCount: WritableAtom<number, [number], void>,
  hasGambleOutcomeVideoStarted: WritableAtom<boolean, [boolean], void>,
  spinnerShownAt: WritableAtom<string | null, [string | null], void>
) {
  return () => {
    const currentCount = get(persistedGambleCount);
    const newCount = currentCount + 1;

    set(persistedGambleCount, newCount);
    set(displayGambleCount, 0);
    set(hasGambleOutcomeVideoStarted, true);

    // If we just hit 200 OR if count is already 200+ and spinner hasn't been flagged...
    if (newCount >= 200 && get(spinnerShownAt) === null) {
      const rightNow = new Date().toISOString();
      set(spinnerShownAt, rightNow);
      console.log("> Refresh Spinner shown at:", new Date(rightNow).toLocaleString());
    }

    console.log("> Rolling for a win...");
  };
}
