export const languages = {
  en: "English",
  id: "Indonesia"
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "en";

export function normalizeLang(value: string | undefined): Lang {
  return value === "id" || value === "en" ? value : defaultLang;
}

export function localizePath(lang: Lang, path = "") {
  const cleanPath = path.replace(/^\/+/, "");
  return `/${lang}/${cleanPath}`.replace(/\/$/, "/");
}
