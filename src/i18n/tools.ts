import type { Locale } from "../lib/i18n";

export interface ToolsRunwayTranslation {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  sub: string;
  trustItems: [string, string, string];
  faqTitle: string;
  faqSub: string;
  faqItems: { q: string; a: string }[];
  relatedTitle: string;
  relatedQuitBlurb: string;
  relatedBurnBlurb: string;
}

export const toolsRunwayTranslations: Record<Locale, ToolsRunwayTranslation> = {
  en: {
    metaTitle: "Free Runway & Burn Rate Calculator | Easeful",
    metaDescription:
      "See how long your savings will last. Enter your income, expenses, and savings and get your monthly burn rate and runway right away. No sign-up needed.",
    eyebrow: "Free tool · No sign-up",
    h1: "Runway & burn rate calculator",
    sub: "Enter your income, expenses, and savings and watch your runway update as you type. Nothing saved, nothing sent anywhere. It all happens right in your browser.",
    trustItems: ["No sign-up", "Nothing saved", "Takes about a minute"],
    faqTitle: "Common questions",
    faqSub: "A few things worth knowing before you use the calculator.",
    faqItems: [
      {
        q: "What is financial runway?",
        a: "Runway is how many months your savings can cover your expenses if your income stopped or dropped. It's your savings divided by your monthly burn rate.",
      },
      {
        q: "What is burn rate?",
        a: "Burn rate is what you spend each month, net of any income coming in. Spend more than you earn, and that gap is what eats into your savings.",
      },
      {
        q: "Is this calculator free?",
        a: "Yes. It's completely free, no sign-up required, and nothing you type is saved or sent anywhere. The math runs right in your browser.",
      },
      {
        q: "Does this calculator save my data?",
        a: "No. This page doesn't store or transmit the numbers you enter. If you want to save a snapshot and explore scenarios over time, that's what the free Easeful planner is for.",
      },
    ],
    relatedTitle: "Related guides",
    relatedQuitBlurb: "Five checks to run before you resign, so the decision is based on numbers instead of a gut feeling.",
    relatedBurnBlurb: "Most people are off by a few hundred euros a month. Here's how to get your real number.",
  },
  hr: {
    metaTitle: "Besplatni kalkulator financijske piste i burn ratea | Easeful",
    metaDescription:
      "Pogledaj koliko će ti štednja trajati. Unesi prihod, troškove i štednju i odmah dobij svoju stopu potrošnje i pistu. Bez potrebe za registracijom.",
    eyebrow: "Besplatni alat · Bez registracije",
    h1: "Kalkulator financijske piste i burn ratea",
    sub: "Unesi prihod, troškove i štednju i gledaj kako se tvoja pista ažurira dok tipkaš. Ništa se ne sprema, ništa se ne šalje. Sve se odvija u tvom pregledniku.",
    trustItems: ["Bez registracije", "Ništa se ne sprema", "Traje oko minute"],
    faqTitle: "Česta pitanja",
    faqSub: "Nekoliko stvari koje vrijedi znati prije korištenja kalkulatora.",
    faqItems: [
      {
        q: "Što je financijska pista?",
        a: "Pista je broj mjeseci tijekom kojih tvoja štednja može pokriti tvoje troškove ako ti prihod prestane ili padne. To je tvoja štednja podijeljena s mjesečnom stopom potrošnje.",
      },
      {
        q: "Što je stopa potrošnje (burn rate)?",
        a: "Stopa potrošnje je koliko trošiš svaki mjesec, umanjeno za prihod koji ti dolazi. Ako trošiš više nego što zarađuješ, ta razlika ti nagriza štednju.",
      },
      {
        q: "Je li ovaj kalkulator besplatan?",
        a: "Da. Potpuno je besplatan, nije potrebna registracija, a ništa što upišeš se ne sprema niti šalje nikamo. Izračun se odvija u tvom pregledniku.",
      },
      {
        q: "Sprema li ovaj kalkulator moje podatke?",
        a: "Ne. Ova stranica ne pohranjuje niti prenosi brojeve koje upišeš. Ako želiš spremiti snimku i istraživati scenarije kroz vrijeme, za to služi besplatni Easeful planer.",
      },
    ],
    relatedTitle: "Povezani vodiči",
    relatedQuitBlurb: "Pet provjera koje vrijedi napraviti prije otkaza, kako bi odluka bila utemeljena na brojkama, a ne na osjećaju.",
    relatedBurnBlurb: "Većina ljudi pogriješi za nekoliko stotina eura mjesečno. Evo kako doći do stvarnog broja.",
  },
  de: {
    metaTitle: "Kostenloser Startbahn- und Burn-Rate-Rechner | Easeful",
    metaDescription:
      "Sieh, wie lange deine Ersparnisse reichen. Gib dein Einkommen, deine Ausgaben und Ersparnisse ein und erhalte sofort deine Burn Rate und Startbahn. Keine Registrierung nötig.",
    eyebrow: "Kostenloses Tool · Keine Registrierung",
    h1: "Startbahn- und Burn-Rate-Rechner",
    sub: "Gib dein Einkommen, deine Ausgaben und Ersparnisse ein und sieh, wie sich deine Startbahn beim Tippen aktualisiert. Nichts wird gespeichert, nichts wird gesendet. Alles läuft direkt in deinem Browser.",
    trustItems: ["Keine Registrierung", "Nichts wird gespeichert", "Dauert etwa eine Minute"],
    faqTitle: "Häufige Fragen",
    faqSub: "Ein paar Dinge, die gut zu wissen sind, bevor du den Rechner nutzt.",
    faqItems: [
      {
        q: "Was ist die finanzielle Startbahn?",
        a: "Die Startbahn zeigt, wie viele Monate deine Ersparnisse deine Ausgaben decken, falls dein Einkommen wegfällt oder sinkt. Sie ist deine Ersparnisse geteilt durch deine monatliche Burn Rate.",
      },
      {
        q: "Was ist die Burn Rate?",
        a: "Die Burn Rate ist das, was du monatlich ausgibst, abzüglich eingehenden Einkommens. Gibst du mehr aus, als du verdienst, frisst genau diese Lücke deine Ersparnisse auf.",
      },
      {
        q: "Ist dieser Rechner kostenlos?",
        a: "Ja. Er ist komplett kostenlos, keine Registrierung nötig, und nichts, was du eingibst, wird gespeichert oder irgendwohin gesendet. Die Berechnung läuft direkt in deinem Browser.",
      },
      {
        q: "Speichert dieser Rechner meine Daten?",
        a: "Nein. Diese Seite speichert oder überträgt die eingegebenen Zahlen nicht. Wenn du einen Snapshot speichern und Szenarien über die Zeit erkunden willst, ist dafür der kostenlose Easeful-Planer da.",
      },
    ],
    relatedTitle: "Passende Ratgeber",
    relatedQuitBlurb: "Fünf Checks vor der Kündigung, damit die Entscheidung auf Zahlen basiert und nicht nur auf einem Gefühl.",
    relatedBurnBlurb: "Die meisten liegen um ein paar hundert Euro im Monat daneben. So findest du deine echte Zahl.",
  },
  es: {
    metaTitle: "Calculadora gratuita de margen y tasa de gasto | Easeful",
    metaDescription:
      "Ve cuánto durarán tus ahorros. Introduce tus ingresos, gastos y ahorros y obtén tu tasa de gasto y margen al instante. Sin necesidad de registro.",
    eyebrow: "Herramienta gratuita · Sin registro",
    h1: "Calculadora de margen y tasa de gasto",
    sub: "Introduce tus ingresos, gastos y ahorros y mira cómo se actualiza tu margen mientras escribes. Nada se guarda, nada se envía. Todo ocurre en tu navegador.",
    trustItems: ["Sin registro", "Nada se guarda", "Tarda alrededor de un minuto"],
    faqTitle: "Preguntas frecuentes",
    faqSub: "Algunas cosas que conviene saber antes de usar la calculadora.",
    faqItems: [
      {
        q: "¿Qué es el margen financiero (runway)?",
        a: "El margen es el número de meses que tus ahorros pueden cubrir tus gastos si tu ingreso se detiene o baja. Es tu ahorro dividido entre tu tasa de gasto mensual.",
      },
      {
        q: "¿Qué es la tasa de gasto (burn rate)?",
        a: "La tasa de gasto es lo que gastas cada mes, descontando cualquier ingreso que entra. Si gastas más de lo que ganas, esa diferencia es lo que consume tus ahorros.",
      },
      {
        q: "¿Es gratuita esta calculadora?",
        a: "Sí. Es completamente gratuita, no necesita registro, y nada de lo que escribas se guarda ni se envía a ningún sitio. El cálculo ocurre en tu navegador.",
      },
      {
        q: "¿Guarda esta calculadora mis datos?",
        a: "No. Esta página no almacena ni transmite los números que introduces. Si quieres guardar una instantánea y explorar escenarios con el tiempo, para eso está el planificador gratuito de Easeful.",
      },
    ],
    relatedTitle: "Guías relacionadas",
    relatedQuitBlurb: "Cinco comprobaciones antes de renunciar, para que la decisión se base en números y no en una corazonada.",
    relatedBurnBlurb: "La mayoría se equivoca por unos cientos de euros al mes. Así consigues tu número real.",
  },
};

// Related-guide post metadata per locale, matching the actual published blog posts.
export const toolsRelatedPosts: Record<
  Locale,
  { quitSlug: string; quitTitle: string; burnSlug: string; burnTitle: string }
> = {
  en: {
    quitSlug: "can-i-afford-to-quit-my-job",
    quitTitle: "Can I Afford to Quit My Job? 5 Checks to Run First",
    burnSlug: "personal-burn-rate-calculator",
    burnTitle: "Personal Burn Rate Calculator: How to Calculate Yours",
  },
  hr: {
    quitSlug: "mogu-li-si-priustiti-dati-otkaz",
    quitTitle: "Mogu li si priuštiti dati otkaz? 5 financijskih provjera",
    burnSlug: "kalkulator-osobnog-burn-ratea",
    burnTitle: "Kalkulator osobnog burn ratea: Kako ga izračunati",
  },
  de: {
    quitSlug: "kann-ich-mir-leisten-zu-kuendigen",
    quitTitle: "Kann ich es mir leisten zu kündigen? 5 Finanz-Checks",
    burnSlug: "persoenlicher-burn-rate-rechner",
    burnTitle: "Persönlicher Burn Rate Rechner: Wie du ihn berechnest",
  },
  es: {
    quitSlug: "puedo-permitirme-dejar-mi-trabajo",
    quitTitle: "¿Puedo dejar mi trabajo? 5 comprobaciones financieras",
    burnSlug: "calculadora-tasa-gasto-mensual",
    burnTitle: "Calculadora de tasa de gasto personal: cómo calcularla",
  },
};
