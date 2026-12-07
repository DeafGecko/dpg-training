import { useState } from "react";

// Which parts of the story view a translator wants to see.
export type ViewKey = "icon" | "lexicon" | "exegesis" | "storyboard" | "signRoots";
export type ViewPreferences = Record<ViewKey, boolean>;

export const VIEW_OPTIONS: { key: ViewKey; label: string }[] = [
  { key: "icon", label: "Icon Download" },
  { key: "lexicon", label: "Lexicon" },
  { key: "exegesis", label: "Exegesis" },
  { key: "storyboard", label: "Storyboard" },
  { key: "signRoots", label: "Sign Roots" },
];

const DEFAULT_PREFS: ViewPreferences = {
  icon: true,
  lexicon: true,
  exegesis: true,
  storyboard: true,
  signRoots: true,
};

const STORAGE_KEY = "dpg.viewPreferences";

function loadPrefs(): ViewPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
    const prefs = { ...DEFAULT_PREFS };
    for (const { key } of VIEW_OPTIONS) {
      if (typeof saved?.[key] === "boolean") prefs[key] = saved[key];
    }
    return prefs;
  } catch {
    return DEFAULT_PREFS;
  }
}

function savePrefs(prefs: ViewPreferences) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage can be blocked (e.g. private mode); prefs still apply this visit.
  }
}

// View preferences, kept in localStorage so they persist between visits.
export function useViewPreferences() {
  const [prefs, setPrefs] = useState<ViewPreferences>(loadPrefs);

  const setPref = (key: ViewKey, value: boolean) => {
    setPrefs((prev) => {
      const next = { ...prev, [key]: value };
      savePrefs(next);
      return next;
    });
  };

  return { prefs, setPref };
}
