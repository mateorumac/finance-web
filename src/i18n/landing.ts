import type { Locale } from '../lib/i18n';

export type LandingT = {
  brand: string;
  headline: string;
  subheadline: string;
  headerCta: string;
  heroCta: string;
  footerCta: string;
  pill1: string;
  pill2: string;
  pill3: string;
  q1Title: string;
  q1Body: string;
  q2Title: string;
  q2Body: string;
  q3Title: string;
  q3Body: string;
  footerTrustLabel: string;
  footerCtaTitle: string;
  footerCtaText: string;
  footer: string;
  landingPricingTitle: string;
  landingPricingDesc: string;
  landingPricingMore: string;
  lpFaqTitle: string;
  lpFaqSub: string;
  langLabel: string;
  langEn: string;
  langHr: string;
};

export type LandingMeta = {
  title: string;
  description: string;
};

export const landingTranslations: Record<Locale, LandingT> = {
  en: {
    brand: "Easeful",
    headline: "Can you afford life's big decisions?",
    subheadline:
      "See how your financial choices play out before you make them.\nCompare scenarios and understand how each decision affects your financial runway.",
    headerCta: "Try for free",
    heroCta: "Start planning for free",
    footerCta: "Try for free",
    pill1: "No bank connections",
    pill2: "No personal documents",
    pill3: "No ID photos",
    q1Title: "Can I afford to quit my job?",
    q1Body:
      "See how long your savings can sustain you, and what changes improve your runway.",
    q2Title: "What if I move cities?",
    q2Body:
      "Compare scenarios side by side, account for rent and cost-of-living shifts, and see the true monthly impact before you commit.",
    q3Title: "Should I start a side business?",
    q3Body:
      "Model extra income streams, seasonality and uncertainty, and see how your safety margin changes month by month.",
    footerTrustLabel: "Trust promises",
    footerCtaTitle: "Ready to plan with clarity?",
    footerCtaText: "Start exploring your scenarios today.",
    footer: "Easeful. Built for thoughtful decisions.",
    landingPricingTitle: "Simple, transparent pricing",
    landingPricingDesc:
      "Start free and explore your scenarios. Upgrade when you need unlimited planning and more powerful decision tools.",
    landingPricingMore: "See full pricing details →",
    lpFaqTitle: "Questions people often ask",
    lpFaqSub: "Understanding how Easeful works before you start.",
    langLabel: "Language",
    langEn: "Eng",
    langHr: "Hrv",
  },
  hr: {
    brand: "Easeful",
    headline: "Možeš li si priuštiti velike životne odluke?",
    subheadline:
      "Pogledaj kako će se tvoje financijske odluke razvijati prije nego što ih doneseš.\nUsporedi scenarije i razumij kako svaka odluka utječe na tvoju financijsku sigurnost.",
    headerCta: "Isprobaj besplatno",
    heroCta: "Počni planirati besplatno",
    footerCta: "Isprobaj besplatno",
    pill1: "Bez povezivanja s bankom",
    pill2: "Bez osobnih dokumenata",
    pill3: "Bez fotografija osobne iskaznice",
    q1Title: "Mogu li si priuštiti dati otkaz?",
    q1Body:
      "Saznaj koliko dugo te štednja može držati i što najviše poboljšava runway.",
    q2Title: "Što ako se preselim u drugi grad?",
    q2Body:
      "Usporedi scenarije jedan uz drugi, uključi promjene najma i troškova života, i vidi stvarni mjesečni utjecaj prije odluke.",
    q3Title: "Trebam li pokrenuti side business?",
    q3Body:
      "Modeliraj dodatne izvore prihoda, sezonalnost i nesigurnost, i vidi kako se mijenja safety margin iz mjeseca u mjesec.",
    footerTrustLabel: "Povjerenje",
    footerCtaTitle: "Spremni planirati s više jasnoće?",
    footerCtaText: "Počnite istraživati svoje scenarije već danas.",
    footer: "Easeful. Stvoreno za promišljene odluke.",
    landingPricingTitle: "Jednostavne, transparentne cijene",
    landingPricingDesc:
      "Počnite besplatno i istražite svoje scenarije. Nadogradite kada vam zatreba neograničeno planiranje i napredniji alati za donošenje odluka.",
    landingPricingMore: "Vidi sve detalje o cijenama →",
    lpFaqTitle: "Pitanja koja se često postavljaju",
    lpFaqSub: "Saznaj kako Easeful funkcionira prije nego što počneš.",
    langLabel: "Jezik",
    langEn: "Eng",
    langHr: "Hrv",
  },
  de: {
    brand: "Easeful",
    headline: "Kannst du dir grosse Entscheidungen im Leben leisten?",
    subheadline:
      "Sieh, wie sich deine finanziellen Entscheidungen entwickeln, bevor du sie triffst.\nVergleiche Szenarien und verstehe, wie sich jede Entscheidung auf deinen finanziellen Runway auswirkt.",
    headerCta: "Kostenlos testen",
    heroCta: "Kostenlos planen starten",
    footerCta: "Kostenlos testen",
    pill1: "Keine Bankverbindungen",
    pill2: "Keine persönlichen Dokumente",
    pill3: "Keine Ausweisfotos",
    q1Title: "Kann ich es mir leisten, meinen Job zu kuendigen?",
    q1Body:
      "Sieh, wie lange deine Ersparnisse dich tragen und welche Veraenderungen deinen Runway verbessern.",
    q2Title: "Was, wenn ich in eine andere Stadt ziehe?",
    q2Body:
      "Vergleiche Szenarien nebeneinander, beruecksichtige Miete und Lebenshaltungskosten und sieh die echte monatliche Auswirkung, bevor du dich entscheidest.",
    q3Title: "Sollte ich ein Nebenbusiness starten?",
    q3Body:
      "Modelliere zusaetzliche Einnahmen, Saisonalitaet und Unsicherheit und sieh, wie sich dein Sicherheitspuffer Monat fuer Monat veraendert.",
    footerTrustLabel: "Vertrauen",
    footerCtaTitle: "Bereit, mit mehr Klarheit zu planen?",
    footerCtaText: "Beginnen Sie noch heute, Ihre Szenarien zu erkunden.",
    footer: "Easeful. Entwickelt für durchdachte Entscheidungen.",
    landingPricingTitle: "Einfache, transparente Preise",
    landingPricingDesc:
      "Starten Sie kostenlos und erkunden Sie Ihre Szenarien. Wechseln Sie zu Pro, wenn Sie unbegrenzte Planung und leistungsstärkere Entscheidungswerkzeuge benötigen.",
    landingPricingMore: "Alle Preisdetails ansehen →",
    lpFaqTitle: "Häufig gestellte Fragen",
    lpFaqSub: "Erfahre, wie Easeful funktioniert, bevor du anfängst.",
    langLabel: "Sprache",
    langEn: "Eng",
    langHr: "Hrv",
  },
};

export const landingMeta: Record<Locale, LandingMeta> = {
  en: {
    title:
      "Can I Quit My Job or Move Cities? Financial Runway Calculator - Easeful",
    description:
      "Easeful helps you understand your financial runway, cash flow and risk before major life decisions like quitting a job, moving cities or starting a side business.",
  },
  hr: {
    title:
      "Mogu li dati otkaz ili se preseliti? Financijska jasnoća za životne odluke - Easeful",
    description:
      "Easeful ti pomaže razumjeti financijsku sigurnost, mjesečne troškove i rizik prije velikih odluka poput davanja otkaza, selidbe ili pokretanja dodatnog posla.",
  },
  de: {
    title:
      "Kann ich meinen Job kuendigen oder umziehen? Finanzielle Klarheit fuer Lebensentscheidungen - Easeful",
    description:
      "Easeful hilft dir, finanziellen Runway, Cashflow und Risiko vor grossen Lebensentscheidungen wie Kuendigung, Umzug oder dem Start eines Nebenbusiness zu verstehen.",
  },
};
