import type { Locale } from "../lib/i18n";

export interface NotFoundTranslation {
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  body: string;
  ctaPrimary: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
}

export const notFoundTranslations: Record<Locale, NotFoundTranslation> = {
  en: {
    title: "Page Not Found — Easeful",
    description: "The page you're looking for doesn't exist or has been moved.",
    eyebrow: "404",
    headline: "Nothing here.",
    body: "The page you're looking for doesn't exist or has been moved. Let's get you back on track.",
    ctaPrimary: "Go back home",
    ctaSecondary: "Open the app",
    ctaSecondaryHref: "https://app.easeful.mateorumac.com/?lang=en",
  },
  hr: {
    title: "Stranica nije pronađena — Easeful",
    description: "Stranica koju tražiš ne postoji ili je premještena.",
    eyebrow: "404",
    headline: "Ovdje nema ništa.",
    body: "Stranica koju tražiš ne postoji ili je premještena. Hajdemo te vratiti na pravi put.",
    ctaPrimary: "Natrag na početnu",
    ctaSecondary: "Otvori aplikaciju",
    ctaSecondaryHref: "https://app.easeful.mateorumac.com/?lang=hr",
  },
  de: {
    title: "Seite nicht gefunden — Easeful",
    description: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    eyebrow: "404",
    headline: "Hier ist nichts.",
    body: "Die gesuchte Seite existiert nicht oder wurde verschoben. Lass uns dich wieder auf den richtigen Weg bringen.",
    ctaPrimary: "Zurück zur Startseite",
    ctaSecondary: "App öffnen",
    ctaSecondaryHref: "https://app.easeful.mateorumac.com/?lang=de",
  },
  es: {
    title: "Página no encontrada — Easeful",
    description: "La página que buscas no existe o ha sido movida.",
    eyebrow: "404",
    headline: "Aquí no hay nada.",
    body: "La página que buscas no existe o ha sido movida. Volvamos a ponerte en camino.",
    ctaPrimary: "Volver al inicio",
    ctaSecondary: "Abrir la app",
    ctaSecondaryHref: "https://app.easeful.mateorumac.com/?lang=es",
  },
};
