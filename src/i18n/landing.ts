import type { Locale } from '../lib/i18n';

export type LandingT = {
  brand: string;
  headline: string;
  subheadline: string;
  headerCta: string;
  heroCta: string;
  heroSecondaryCta: string;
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
  metricMonths: string;
  metricRunway: string;
  metricPerMonth: string;
  blogSectionTitle: string;
  blogSectionCta: string;
};

export type LandingMeta = {
  title: string;
  description: string;
};

export const landingTranslations: Record<Locale, LandingT> = {
  en: {
    brand: "Easeful",
    headline: "Can you afford life's <span class=\"hAccent\">big decisions</span>?",
    subheadline:
      "See how your financial choices play out before you make them.\nCompare scenarios and understand how each decision affects your financial runway.",
    headerCta: "Try for free",
    heroCta: "Start planning for free",
    heroSecondaryCta: "Try the calculator",
    footerCta: "Try for free",
    pill1: "No bank connections",
    pill2: "No personal documents",
    pill3: "No ID photos",
    q1Title: "Can I afford to quit my job?",
    q1Body: "See how long your savings hold before they run out.",
    q2Title: "What if I move cities?",
    q2Body: "Compare your costs before and after the move.",
    q3Title: "Should I start a side business?",
    q3Body: "See how extra income changes your monthly cash flow.",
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
    metricMonths: "mo",
    metricRunway: "runway",
    metricPerMonth: "/mo",
    blogSectionTitle: "From the blog",
    blogSectionCta: "All articles",
  },
  hr: {
    brand: "Easeful",
    headline: "Možeš li si priuštiti velike <span class=\"hAccent\">životne odluke</span>?",
    subheadline:
      "Pogledaj kako će se tvoje financijske odluke razvijati prije nego što ih doneseš.\nUsporedi scenarije i razumij kako svaka odluka utječe na tvoju financijsku sigurnost.",
    headerCta: "Isprobaj besplatno",
    heroCta: "Počni planirati besplatno",
    heroSecondaryCta: "Isprobaj kalkulator",
    footerCta: "Isprobaj besplatno",
    pill1: "Bez povezivanja s bankom",
    pill2: "Bez osobnih dokumenata",
    pill3: "Bez fotografija osobne iskaznice",
    q1Title: "Mogu li si priuštiti dati otkaz?",
    q1Body: "Vidi koliko dugo tvoja štednja može potrajati.",
    q2Title: "Što ako se preselim u drugi grad?",
    q2Body: "Usporedi troškove prije i nakon selidbe.",
    q3Title: "Trebam li pokrenuti side business?",
    q3Body: "Vidi kako dodatan prihod mijenja tvoj novčani tok.",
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
    metricMonths: "mj",
    metricRunway: "rezerva",
    metricPerMonth: "/mj",
    blogSectionTitle: "Iz bloga",
    blogSectionCta: "Svi članci",
  },
  de: {
    brand: "Easeful",
    headline: "Kannst du dir <span class=\"hAccent\">große Entscheidungen</span> leisten?",
    subheadline:
      "Sieh, wie sich deine finanziellen Entscheidungen entwickeln, bevor du sie triffst.\nVergleiche Szenarien und verstehe, wie sich jede Entscheidung auf deinen finanziellen Runway auswirkt.",
    headerCta: "Kostenlos testen",
    heroCta: "Kostenlos planen starten",
    heroSecondaryCta: "Rechner ausprobieren",
    footerCta: "Kostenlos testen",
    pill1: "Keine Bankverbindungen",
    pill2: "Keine persönlichen Dokumente",
    pill3: "Keine Ausweisfotos",
    q1Title: "Kann ich es mir leisten, meinen Job zu kündigen?",
    q1Body: "Sieh, wie lange deine Ersparnisse reichen.",
    q2Title: "Was, wenn ich in eine andere Stadt ziehe?",
    q2Body: "Vergleiche deine Kosten vor und nach dem Umzug.",
    q3Title: "Sollte ich ein Nebenbusiness starten?",
    q3Body: "Sieh, wie Nebeneinkommen deinen monatlichen Cashflow verändert.",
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
    metricMonths: "Mo.",
    metricRunway: "Reserve",
    metricPerMonth: "/Mo.",
    blogSectionTitle: "Aus dem Blog",
    blogSectionCta: "Alle Artikel",
  },
  es: {
    brand: "Easeful",
    headline: "¿Puedes permitirte las grandes <span class=\"hAccent\">decisiones de tu vida</span>?",
    subheadline:
      "Descubre cómo se desarrollarán tus decisiones financieras antes de tomarlas.\nCompara escenarios y entiende cómo cada decisión afecta tu margen financiero.",
    headerCta: "Pruébalo gratis",
    heroCta: "Empieza a planificar gratis",
    heroSecondaryCta: "Probar la calculadora",
    footerCta: "Pruébalo gratis",
    pill1: "Sin conexión bancaria",
    pill2: "Sin documentos personales",
    pill3: "Sin fotos de DNI",
    q1Title: "¿Puedo permitirme renunciar a mi trabajo?",
    q1Body: "Descubre cuánto tiempo pueden sostenerte tus ahorros.",
    q2Title: "¿Y si me mudo a otra ciudad?",
    q2Body: "Compara tus gastos antes y después de la mudanza.",
    q3Title: "¿Debería iniciar un negocio paralelo?",
    q3Body: "Ve cómo los ingresos extra cambian tu flujo de caja mensual.",
    footerTrustLabel: "Confianza",
    footerCtaTitle: "¿Listo para planificar con claridad?",
    footerCtaText: "Empieza a modelar tus escenarios financieros gratis. Sin conexión bancaria.",
    footer: "Easeful. Creado para decisiones reflexivas.",
    landingPricingTitle: "Precios simples y transparentes",
    landingPricingDesc:
      "Empieza gratis con nuestro planificador de escenarios financieros. Mejora a Pro para escenarios ilimitados, comparación y exportación a PDF.",
    landingPricingMore: "Ver todos los detalles de precios",
    lpFaqTitle: "Preguntas frecuentes",
    lpFaqSub: "Entiende cómo funciona Easeful antes de empezar.",
    langLabel: "Idioma",
    langEn: "Ing",
    langHr: "Cro",
    metricMonths: "mes",
    metricRunway: "margen",
    metricPerMonth: "/mes",
    blogSectionTitle: "Del blog",
    blogSectionCta: "Todos los artículos",
  },
};

export const landingMeta: Record<Locale, LandingMeta> = {
  en: {
    title:
      "Financial Runway Calculator – Plan Your Next Big Decision | Easeful",
    description:
      "See how long your money lasts before quitting, relocating, or going freelance. Free financial runway calculator — model best, realistic, and worst-case scenarios. No bank connection needed.",
  },
  hr: {
    title:
      "Kalkulator financijske piste – Planiraj svoju sljedeću veliku odluku | Easeful",
    description:
      "Saznaj koliko dugo ti traju novci prije otkaza, selidbe ili freelancinga. Besplatni kalkulator financijske piste — modeliraj optimistične, realne i pesimistične scenarije. Bez banke.",
  },
  de: {
    title:
      "Finanzieller Runway-Rechner – Plane deine nächste große Entscheidung | Easeful",
    description:
      "Sieh, wie lange dein Geld vor Kündigung, Umzug oder dem Start als Freelancer reicht. Kostenloser Runway-Rechner — modelliere Best-, Realistic- und Worst-Case-Szenarien. Keine Bankverbindung nötig.",
  },
  es: {
    title:
      "Calculadora de margen financiero – Planifica tu próxima gran decisión | Easeful",
    description:
      "Descubre cuánto tiempo dura tu dinero antes de renunciar, mudarte o hacerte autónomo. Calculadora de margen financiero gratuita — modela escenarios optimistas, realistas y pesimistas. Sin conexión bancaria.",
  },
};
