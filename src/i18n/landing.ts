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
      "Model your financial runway. See how long your savings hold and which changes give you more time.",
    q2Title: "What if I move cities?",
    q2Body:
      "Plan your cash flow before and after the move. Compare costs side by side and see the real monthly impact on your finances.",
    q3Title: "Should I start a side business?",
    q3Body:
      "Add income scenarios to your financial plan and see how a side business changes your runway and monthly cash flow.",
    footerTrustLabel: "Trust promises",
    footerCtaTitle: "Ready to plan with clarity?",
    footerCtaText: "Start modeling your financial scenarios free. No bank connection needed.",
    footer: "Easeful. Built for thoughtful decisions.",
    landingPricingTitle: "Simple, transparent pricing",
    landingPricingDesc:
      "Start free with our financial scenario planner. Upgrade to Pro for unlimited cash flow scenarios and side-by-side comparison.",
    landingPricingMore: "See full pricing details",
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
      "Modeliraj svoju financijsku sigurnost. Vidi koliko dugo štednja drži i koje promjene ti daju više vremena.",
    q2Title: "Što ako se preselim u drugi grad?",
    q2Body:
      "Planiraj novčani tok prije i nakon selidbe. Usporedi troškove jednim pogledom i vidi stvarni utjecaj na tvoje financije.",
    q3Title: "Trebam li pokrenuti side business?",
    q3Body:
      "Dodaj scenarije prihoda u financijski plan i vidi kako side business mijenja tvoju financijsku sigurnost i novčani tok.",
    footerTrustLabel: "Povjerenje",
    footerCtaTitle: "Spremni planirati s više jasnoće?",
    footerCtaText: "Počni modelirati financijske scenarije besplatno. Bez povezivanja s bankom.",
    footer: "Easeful. Stvoreno za promišljene odluke.",
    landingPricingTitle: "Jednostavne, transparentne cijene",
    landingPricingDesc:
      "Počni besplatno s alatom za planiranje financijskih scenarija. Nadogradi na Pro za neograničene scenarije novčanog toka i usporedbu jednim pogledom.",
    landingPricingMore: "Vidi sve detalje o cijenama",
    lpFaqTitle: "Pitanja koja se često postavljaju",
    lpFaqSub: "Saznaj kako Easeful funkcionira prije nego što počneš.",
    langLabel: "Jezik",
    langEn: "Eng",
    langHr: "Hrv",
  },
  de: {
    brand: "Easeful",
    headline: "Kannst du dir große Entscheidungen im Leben leisten?",
    subheadline:
      "Sieh, wie sich deine finanziellen Entscheidungen entwickeln, bevor du sie triffst.\nVergleiche Szenarien und verstehe, wie sich jede Entscheidung auf deinen finanziellen Runway auswirkt.",
    headerCta: "Kostenlos testen",
    heroCta: "Kostenlos planen starten",
    footerCta: "Kostenlos testen",
    pill1: "Keine Bankverbindungen",
    pill2: "Keine persönlichen Dokumente",
    pill3: "Keine Ausweisfotos",
    q1Title: "Kann ich es mir leisten, meinen Job zu kündigen?",
    q1Body:
      "Modelliere deinen finanziellen Runway. Sieh, wie lange deine Ersparnisse reichen und welche Änderungen dir mehr Zeit geben.",
    q2Title: "Was, wenn ich in eine andere Stadt ziehe?",
    q2Body:
      "Plane deinen Cashflow vor und nach dem Umzug. Vergleiche Kosten nebeneinander und sieh die echte monatliche Auswirkung auf deine Finanzen.",
    q3Title: "Sollte ich ein Nebenbusiness starten?",
    q3Body:
      "Füge Einkommensszenarien zu deinem Finanzplan hinzu und sieh, wie ein Nebenbusiness deinen Runway und monatlichen Cashflow beeinflusst.",
    footerTrustLabel: "Vertrauen",
    footerCtaTitle: "Bereit, mit mehr Klarheit zu planen?",
    footerCtaText: "Modelliere deine Finanzszenarien kostenlos. Keine Bankverbindung nötig.",
    footer: "Easeful. Entwickelt für durchdachte Entscheidungen.",
    landingPricingTitle: "Einfache, transparente Preise",
    landingPricingDesc:
      "Starte kostenlos mit unserem Finanz-Szenarioplaner. Upgrade auf Pro für unbegrenzte Cashflow-Szenarien und Nebeneinander-Vergleich.",
    landingPricingMore: "Alle Preisdetails ansehen",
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
      "Can I Afford to Quit My Job? Financial Runway Calculator – Easeful",
    description:
      "Free financial scenario planner. Understand your runway and cash flow before quitting a job, moving, or starting a business. No bank connection needed.",
  },
  hr: {
    title:
      "Mogu li dati otkaz ili se preseliti? Financijska jasnoća za životne odluke - Easeful",
    description:
      "Besplatni alat za financijske scenarije. Razumij svoju sigurnost i novčani tok prije davanja otkaza, selidbe ili pokretanja posla. Bez banke.",
  },
  de: {
    title:
      "Kann ich mir eine Kündigung leisten? Finanzieller Runway-Rechner – Easeful",
    description:
      "Kostenloser Finanz-Szenarioplaner. Verstehe Runway und Cashflow vor Kündigung, Umzug oder dem Start eines Nebenbusiness. Keine Bankverbindung nötig.",
  },
};
