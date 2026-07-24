import type { Locale } from "../lib/i18n";

export interface WidgetTranslation {
  // Mode-specific headline + sub
  quitHeadline: string;
  quitSub: string;
  burnHeadline: string;
  burnSub: string;
  // Inputs
  incomeLabel: string;
  incomePlaceholder: string;
  expensesLabel: string;
  expensesPlaceholder: string;
  savingsLabel: string;
  savingsPlaceholder: string;
  // Result
  runwayLabel: string;
  runwayIndefinite: string;
  runwayMonthsSuffix: string;
  cashFlowLabel: string;
  cashFlowPositivePrefix: string;
  cashFlowNegativePrefix: string;
  // Zones
  zoneSafeLabel: string;
  zoneSafeText: string;
  zoneCautionLabel: string;
  zoneCautionText: string;
  zoneStressLabel: string;
  zoneStressText: string;
  zoneCriticalLabel: string;
  zoneCriticalText: string;
  // CTA
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  noSignupNote: string;
  // Empty state (before first calculation)
  emptyState: string;
}

export const widgetTranslations: Record<Locale, WidgetTranslation> = {
  en: {
    quitHeadline: "How long could your savings last?",
    quitSub: "Enter your numbers as if you'd already quit. No sign-up, nothing saved.",
    burnHeadline: "What's your real burn rate?",
    burnSub: "See your monthly cash flow and runway in seconds. No sign-up, nothing saved.",
    incomeLabel: "Monthly income",
    incomePlaceholder: "e.g. 3200",
    expensesLabel: "Monthly expenses",
    expensesPlaceholder: "e.g. 2100",
    savingsLabel: "Current savings",
    savingsPlaceholder: "e.g. 15000",
    runwayLabel: "Runway",
    runwayIndefinite: "Indefinite",
    runwayMonthsSuffix: "months",
    cashFlowLabel: "Monthly cash flow",
    cashFlowPositivePrefix: "+",
    cashFlowNegativePrefix: "−",
    zoneSafeLabel: "Safe",
    zoneSafeText: "You've got a comfortable buffer. A calm place to make decisions from.",
    zoneCautionLabel: "Caution",
    zoneCautionText: "Workable, but keep an eye on it. Small changes now make a real difference.",
    zoneStressLabel: "Stress",
    zoneStressText: "It's tight. Worth knowing your options before time gets short.",
    zoneCriticalLabel: "Critical",
    zoneCriticalText: "There's very little room left. Worth looking at what could change that, sooner rather than later.",
    ctaTitle: "This is one moment, not a forecast.",
    ctaText: "A new job, a move, cutting back somewhere: see what it actually does to this number in the free planner.",
    ctaLabel: "Open the free planner",
    noSignupNote: "No account. Nothing you type here is saved.",
    emptyState: "Fill in the numbers above to see your runway.",
  },
  hr: {
    quitHeadline: "Koliko bi ti štednja mogla trajati?",
    quitSub: "Unesi brojeve kao da si već dao/la otkaz. Bez registracije, ništa se ne sprema.",
    burnHeadline: "Kolika je tvoja stvarna stopa potrošnje?",
    burnSub: "Pogledaj svoj mjesečni novčani tok i pistu za par sekundi. Bez registracije, ništa se ne sprema.",
    incomeLabel: "Mjesečni prihod",
    incomePlaceholder: "npr. 3200",
    expensesLabel: "Mjesečni troškovi",
    expensesPlaceholder: "npr. 2100",
    savingsLabel: "Trenutna štednja",
    savingsPlaceholder: "npr. 15000",
    runwayLabel: "Pista",
    runwayIndefinite: "Neograničeno",
    runwayMonthsSuffix: "mjeseci",
    cashFlowLabel: "Mjesečni novčani tok",
    cashFlowPositivePrefix: "+",
    cashFlowNegativePrefix: "−",
    zoneSafeLabel: "Sigurno",
    zoneSafeText: "Imaš solidnu rezervu. Mirno mjesto s kojeg možeš donositi odluke.",
    zoneCautionLabel: "Oprez",
    zoneCautionText: "Izvedivo, ali vrijedi paziti na to. Male promjene sada puno znače.",
    zoneStressLabel: "Stres",
    zoneStressText: "Usko je. Vrijedi znati svoje opcije prije nego što ponestane vremena.",
    zoneCriticalLabel: "Kritično",
    zoneCriticalText: "Ostalo je jako malo prostora. Vrijedi vidjeti što bi to moglo promijeniti, i to uskoro.",
    ctaTitle: "Ovo je jedan trenutak, ne prognoza.",
    ctaText: "Novi posao, selidba, manji trošak: pogledaj što to stvarno radi s ovim brojem u besplatnom planeru.",
    ctaLabel: "Otvori besplatni planer",
    noSignupNote: "Bez računa. Ništa što ovdje upišeš se ne sprema.",
    emptyState: "Unesi brojeve iznad da vidiš svoju pistu.",
  },
  de: {
    quitHeadline: "Wie lange würden deine Ersparnisse reichen?",
    quitSub: "Gib deine Zahlen ein, als hättest du bereits gekündigt. Keine Registrierung, nichts wird gespeichert.",
    burnHeadline: "Wie hoch ist deine echte Burn Rate?",
    burnSub: "Sieh deinen monatlichen Cashflow und deine Startbahn in Sekunden. Keine Registrierung, nichts wird gespeichert.",
    incomeLabel: "Monatliches Einkommen",
    incomePlaceholder: "z. B. 3200",
    expensesLabel: "Monatliche Ausgaben",
    expensesPlaceholder: "z. B. 2100",
    savingsLabel: "Aktuelle Ersparnisse",
    savingsPlaceholder: "z. B. 15000",
    runwayLabel: "Startbahn",
    runwayIndefinite: "Unbegrenzt",
    runwayMonthsSuffix: "Monate",
    cashFlowLabel: "Monatlicher Cashflow",
    cashFlowPositivePrefix: "+",
    cashFlowNegativePrefix: "−",
    zoneSafeLabel: "Sicher",
    zoneSafeText: "Du hast einen ordentlichen Puffer. Ein ruhiger Ausgangspunkt für Entscheidungen.",
    zoneCautionLabel: "Vorsicht",
    zoneCautionText: "Machbar, aber im Auge behalten. Kleine Änderungen bewirken jetzt viel.",
    zoneStressLabel: "Angespannt",
    zoneStressText: "Es ist knapp. Gut zu wissen, welche Optionen du hast, bevor dir die Zeit ausgeht.",
    zoneCriticalLabel: "Kritisch",
    zoneCriticalText: "Es bleibt sehr wenig Spielraum. Am besten bald anschauen, was sich daran ändern lässt.",
    ctaTitle: "Das ist ein Moment, keine Prognose.",
    ctaText: "Ein neuer Job, ein Umzug, eine gestrichene Ausgabe: sieh im kostenlosen Planer, was das mit dieser Zahl macht.",
    ctaLabel: "Kostenlosen Planer öffnen",
    noSignupNote: "Kein Konto nötig. Nichts, was du hier eingibst, wird gespeichert.",
    emptyState: "Trage oben deine Zahlen ein, um deine Startbahn zu sehen.",
  },
  es: {
    quitHeadline: "¿Cuánto durarían tus ahorros?",
    quitSub: "Introduce tus números como si ya hubieras dejado el trabajo. Sin registro, no se guarda nada.",
    burnHeadline: "¿Cuál es tu tasa de gasto real?",
    burnSub: "Ve tu flujo de caja mensual y tu margen en segundos. Sin registro, no se guarda nada.",
    incomeLabel: "Ingresos mensuales",
    incomePlaceholder: "ej. 3200",
    expensesLabel: "Gastos mensuales",
    expensesPlaceholder: "ej. 2100",
    savingsLabel: "Ahorros actuales",
    savingsPlaceholder: "ej. 15000",
    runwayLabel: "Margen",
    runwayIndefinite: "Indefinido",
    runwayMonthsSuffix: "meses",
    cashFlowLabel: "Flujo de caja mensual",
    cashFlowPositivePrefix: "+",
    cashFlowNegativePrefix: "−",
    zoneSafeLabel: "Seguro",
    zoneSafeText: "Tienes un colchón sólido. Un buen punto de partida para decidir con calma.",
    zoneCautionLabel: "Precaución",
    zoneCautionText: "Manejable, pero conviene vigilarlo. Pequeños cambios ahora marcan la diferencia.",
    zoneStressLabel: "Tensión",
    zoneStressText: "Está ajustado. Conviene conocer tus opciones antes de que falte tiempo.",
    zoneCriticalLabel: "Crítico",
    zoneCriticalText: "Queda muy poco margen. Vale la pena ver qué podría cambiarlo, cuanto antes.",
    ctaTitle: "Esto es un momento, no una previsión.",
    ctaText: "Un nuevo trabajo, una mudanza, recortar un gasto: mira qué le hace realmente a este número en el planificador gratuito.",
    ctaLabel: "Abrir el planificador gratuito",
    noSignupNote: "Sin cuenta. Nada de lo que escribas aquí se guarda.",
    emptyState: "Rellena los números de arriba para ver tu margen.",
  },
};
