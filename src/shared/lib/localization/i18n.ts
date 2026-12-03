export const LOCALES = ["pt", "en", "es", "fr", "de"] as const;

export const DEFAULT_LOCALE = "pt";

export const LANGUAGES = [
  { value: "pt", label: "Português" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
] as const;

export type Locale = (typeof LANGUAGES)[number]["value"];
