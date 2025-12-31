import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { createIncrementGambleCount } from "./store.incrementCount";
import { createResetCount } from "./store.resetCount";

export const hasDarkReader = atom(false);
export const hasStartedGambling = atom(false);
export const hasFinishedIntro = atom(false);

export const persistedGambleCount = atomWithStorage("gambleCount", 0);
const displayGambleCount = atom(0);

export const gambleCount = atom((get) => {
  const display = get(displayGambleCount);
  const persisted = get(persistedGambleCount);
  return display > 0 ? display : persisted;
});

export const userLastSeen = atomWithStorage<string>("userLastSeen", new Date().toISOString());
export const spinnerShownAt = atomWithStorage<string | null>("spinnerShownAt", null);
export const hasGambleOutcomeVideoStarted = atom(false);
export const hasReached700GambleCount = atomWithStorage("hasReached700GambleCount", false);

export const incrementGambleCountTrigger = atom(null, (get, set) =>
  createIncrementGambleCount(get, set, persistedGambleCount, displayGambleCount, hasGambleOutcomeVideoStarted, spinnerShownAt)()
);

export const resetCount = atom(null, (get, set) => createResetCount(get, set, persistedGambleCount, displayGambleCount, spinnerShownAt)());


export const shouldShowSpinner = atom((get) => {
  const count = get(persistedGambleCount); // Looks at localStorage count instead of local, derived count
  const lastSeen = get(userLastSeen);
  const shownAt = get(spinnerShownAt);

  if (count < 200) return false;
  if (shownAt === null) return true;

  const lastSeenTime = new Date(lastSeen).getTime();
  const shownAtTime = new Date(shownAt).getTime();

  return lastSeenTime <= shownAtTime;
});

export const hasStoppedGambling = atom(false); // lol
