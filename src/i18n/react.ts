import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import { ui } from "./ui";
import type { Lang } from "./config";

let ready = false;

export function ensureI18n(lang: Lang) {
  if (!ready) {
    i18next.use(initReactI18next).init({
      resources: {
        en: { translation: ui.en },
        id: { translation: ui.id }
      },
      lng: lang,
      fallbackLng: "en",
      interpolation: {
        escapeValue: false
      }
    });
    ready = true;
  }

  if (i18next.language !== lang) {
    i18next.changeLanguage(lang);
  }

  return i18next;
}
