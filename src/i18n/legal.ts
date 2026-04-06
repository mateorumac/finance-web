import type { Locale } from "../lib/i18n";

export interface LegalMeta {
  title: string;
  description: string;
  lastUpdated: string;
  lastUpdatedLabel: string; // e.g. "Last updated:", "Zadnje ažuriranje:", "Letzte Aktualisierung:"
  eyebrow: string;          // e.g. "Legal", "Pravno", "Rechtliches"
  pageHeading: string;      // e.g. "Privacy Policy", "Pravila privatnosti", "Datenschutzerklärung"
  canonicalPath: string;    // e.g. "/en/privacy/"
}

export const privacyMeta: Record<Locale, LegalMeta> = {
  en: {
    title: "Privacy Policy - Easeful",
    description: "How Easeful collects, uses, and protects your personal data. Last updated March 2026.",
    lastUpdated: "10 March 2026",
    lastUpdatedLabel: "Last updated:",
    eyebrow: "Legal",
    pageHeading: "Privacy Policy",
    canonicalPath: "/en/privacy/",
  },
  hr: {
    title: "Pravila privatnosti - Easeful",
    description: "Kako Easeful prikuplja, koristi i štiti vaše osobne podatke. Zadnje ažuriranje: ožujak 2026.",
    lastUpdated: "10. ožujka 2026.",
    lastUpdatedLabel: "Zadnje ažuriranje:",
    eyebrow: "Pravno",
    pageHeading: "Pravila privatnosti",
    canonicalPath: "/hr/privacy/",
  },
  de: {
    title: "Datenschutzerklärung - Easeful",
    description: "Wie Easeful Ihre personenbezogenen Daten erhebt, verwendet und schützt. Letzte Aktualisierung: März 2026.",
    lastUpdated: "10. März 2026",
    lastUpdatedLabel: "Letzte Aktualisierung:",
    eyebrow: "Rechtliches",
    pageHeading: "Datenschutzerklärung",
    canonicalPath: "/de/privacy/",
  },
  es: {
    title: "Política de privacidad - Easeful",
    description: "Cómo Easeful recopila, usa y protege tus datos personales. Última actualización: marzo 2026.",
    lastUpdated: "10 de marzo de 2026",
    lastUpdatedLabel: "Última actualización:",
    eyebrow: "Legal",
    pageHeading: "Política de privacidad",
    canonicalPath: "/es/privacy/",
  },
};

export const termsMeta: Record<Locale, LegalMeta> = {
  en: {
    title: "Terms of Service - Easeful",
    description: "The terms and conditions that govern your use of Easeful. Last updated March 2026.",
    lastUpdated: "10 March 2026",
    lastUpdatedLabel: "Last updated:",
    eyebrow: "Legal",
    pageHeading: "Terms of Service",
    canonicalPath: "/en/terms/",
  },
  hr: {
    title: "Uvjeti korištenja - Easeful",
    description: "Uvjeti i odredbe koji uređuju korištenje Easefula. Zadnje ažuriranje: ožujak 2026.",
    lastUpdated: "10. ožujka 2026.",
    lastUpdatedLabel: "Zadnje ažuriranje:",
    eyebrow: "Pravno",
    pageHeading: "Uvjeti korištenja",
    canonicalPath: "/hr/terms/",
  },
  de: {
    title: "Nutzungsbedingungen - Easeful",
    description: "Die Nutzungsbedingungen, die für die Verwendung von Easeful gelten. Letzte Aktualisierung: März 2026.",
    lastUpdated: "10. März 2026",
    lastUpdatedLabel: "Letzte Aktualisierung:",
    eyebrow: "Rechtliches",
    pageHeading: "Nutzungsbedingungen",
    canonicalPath: "/de/terms/",
  },
  es: {
    title: "Términos de servicio - Easeful",
    description: "Los términos y condiciones que rigen el uso de Easeful. Última actualización: marzo 2026.",
    lastUpdated: "10 de marzo de 2026",
    lastUpdatedLabel: "Última actualización:",
    eyebrow: "Legal",
    pageHeading: "Términos de servicio",
    canonicalPath: "/es/terms/",
  },
};
