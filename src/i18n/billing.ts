import type { Locale } from '../lib/i18n';

// ── Auth page ─────────────────────────────────────────────────────────────────

export type AuthT = {
  pageTitle: string;
  pageDescription: string;
  heading: string;
  sub: string;
  emailLabel: string;
  emailPlaceholder: string;
  submitBtn: string;
  sendingText: string;
  emailError: string;
  formError: string;
  sentHeading: string;
  /** May contain inline HTML (e.g. <strong id="sent-email"></strong>) — use set:html */
  sentSub: string;
  sentHint: string;
  resendBtn: string;
  resendingText: string;
};

export const authTranslations: Record<Locale, AuthT> = {
  en: {
    pageTitle: "Sign in to continue – Easeful",
    pageDescription: "Sign in to access checkout.",
    heading: "Sign in to continue",
    sub: "We'll send you a magic link — no password needed.",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    submitBtn: "Send magic link",
    sendingText: "Sending…",
    emailError: "Please enter a valid email address.",
    formError: "Something went wrong. Please try again.",
    sentHeading: "Check your email",
    sentSub: 'We sent a sign-in link to <strong id="sent-email"></strong>',
    sentHint: "Click the link to continue to checkout. The link expires in 1 hour.",
    resendBtn: "Resend email",
    resendingText: "Sending…",
  },
  hr: {
    pageTitle: "Prijavi se za nastavak – Easeful",
    pageDescription: "Prijavi se za pristup naplati.",
    heading: "Prijavi se za nastavak",
    sub: "Poslat ćemo ti magic link — bez lozinke.",
    emailLabel: "E-mail adresa",
    emailPlaceholder: "ti@primjer.com",
    submitBtn: "Pošalji magic link",
    sendingText: "Šaljem…",
    emailError: "Upiši valjanu e-mail adresu.",
    formError: "Nešto je pošlo po krivu. Pokušaj ponovo.",
    sentHeading: "Provjeri e-mail",
    sentSub: 'Poslali smo link za prijavu na <strong id="sent-email"></strong>',
    sentHint: "Klikni link za nastavak na naplatu. Link istječe za 1 sat.",
    resendBtn: "Pošalji ponovo",
    resendingText: "Šaljem…",
  },
  de: {
    pageTitle: "Anmelden um fortzufahren – Easeful",
    pageDescription: "Melde dich an, um den Checkout zu starten.",
    heading: "Anmelden um fortzufahren",
    sub: "Wir schicken dir einen Magic Link — kein Passwort nötig.",
    emailLabel: "E-Mail-Adresse",
    emailPlaceholder: "du@beispiel.de",
    submitBtn: "Magic Link senden",
    sendingText: "Sende…",
    emailError: "Bitte gib eine gültige E-Mail-Adresse ein.",
    formError: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    sentHeading: "E-Mail prüfen",
    sentSub: 'Wir haben einen Anmelde-Link an <strong id="sent-email"></strong> gesendet.',
    sentHint: "Klicke den Link, um zum Checkout zu gelangen. Der Link läuft in 1 Stunde ab.",
    resendBtn: "E-Mail erneut senden",
    resendingText: "Sende…",
  },
  es: {
    pageTitle: "Iniciar sesión para continuar – Easeful",
    pageDescription: "Inicia sesión para acceder al pago.",
    heading: "Iniciar sesión para continuar",
    sub: "Te enviaremos un enlace mágico — sin contraseña.",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "tu@ejemplo.com",
    submitBtn: "Enviar enlace mágico",
    sendingText: "Enviando…",
    emailError: "Por favor, introduce un correo electrónico válido.",
    formError: "Algo ha salido mal. Por favor, inténtalo de nuevo.",
    sentHeading: "Revisa tu correo",
    sentSub: 'Hemos enviado un enlace de acceso a <strong id="sent-email"></strong>',
    sentHint: "Haz clic en el enlace para continuar al pago. El enlace expira en 1 hora.",
    resendBtn: "Reenviar correo",
    resendingText: "Enviando…",
  },
};

// ── Checkout page ─────────────────────────────────────────────────────────────

export type CheckoutT = {
  pageTitle: string;
  pageDescription: string;
  loadingText: string;
  planDesc: string;
  billingCycleAriaLabel: string;
  yearlyLabel: string;
  monthlyLabel: string;
  perYear: string;
  perMonth: string;
  continueBtn: string;
  trustText: string;
  consentBefore: string;
  consentTermsLabel: string;
  consentAnd: string;
  consentPrivacyLabel: string;
  consentError: string;
  alreadyActiveHeading: string;
  alreadyActiveSub: string;
  manageSubBtn: string;
  openAppBtn: string;
  processingText: string;
  errorHeading: string;
  errorDefault: string;
  retryBtn: string;
  backToPricingBtn: string;
  saveBadgePrefix: string;
};

export const checkoutTranslations: Record<Locale, CheckoutT> = {
  en: {
    pageTitle: "Upgrade to Pro – Easeful",
    pageDescription: "Choose your Easeful Pro plan and get unlimited financial planning.",
    loadingText: "Loading…",
    planDesc: "Unlimited scenarios, all features, cancel anytime.",
    billingCycleAriaLabel: "Billing cycle",
    yearlyLabel: "Yearly",
    monthlyLabel: "Monthly",
    perYear: "/year",
    perMonth: "/month",
    continueBtn: "Continue to payment",
    trustText: "Secured by Stripe · Cancel anytime",
    consentBefore: "I have read and agree to the ",
    consentTermsLabel: "Terms of Service",
    consentAnd: " and ",
    consentPrivacyLabel: "Privacy Policy",
    consentError: "You must agree to the Terms of Service and Privacy Policy to continue.",
    alreadyActiveHeading: "You're already on Pro",
    alreadyActiveSub: "Your Easeful Pro subscription is active.",
    manageSubBtn: "Manage subscription",
    openAppBtn: "Open app",
    processingText: "Redirecting to secure payment…",
    errorHeading: "Something went wrong",
    errorDefault: "Please try again or contact support.",
    retryBtn: "Try again",
    backToPricingBtn: "Back to pricing",
    saveBadgePrefix: "Save",
  },
  hr: {
    pageTitle: "Nadogradi na Pro – Easeful",
    pageDescription: "Odaberi Easeful Pro plan i dobij neograničeno financijsko planiranje.",
    loadingText: "Učitavanje…",
    planDesc: "Neograničeni scenariji, sve značajke, otkaži kad god.",
    billingCycleAriaLabel: "Ciklus naplate",
    yearlyLabel: "Godišnje",
    monthlyLabel: "Mjesečno",
    perYear: "/god",
    perMonth: "/mj",
    continueBtn: "Nastavi na plaćanje",
    trustText: "Zaštićeno Stripeom · Otkaži kad god",
    consentBefore: "Pročitao/la sam i prihvaćam ",
    consentTermsLabel: "Uvjete korištenja",
    consentAnd: " i ",
    consentPrivacyLabel: "Politiku privatnosti",
    consentError: "Moraš prihvatiti Uvjete korištenja i Politiku privatnosti za nastavak.",
    alreadyActiveHeading: "Već si na Prou",
    alreadyActiveSub: "Tvoja Easeful Pro pretplata je aktivna.",
    manageSubBtn: "Upravljaj pretplatom",
    openAppBtn: "Otvori aplikaciju",
    processingText: "Preusmjeravanje na sigurno plaćanje…",
    errorHeading: "Nešto je pošlo po krivu",
    errorDefault: "Pokušaj ponovo ili kontaktiraj podršku.",
    retryBtn: "Pokušaj ponovo",
    backToPricingBtn: "Natrag na cijene",
    saveBadgePrefix: "Uštedi",
  },
  de: {
    pageTitle: "Auf Pro upgraden – Easeful",
    pageDescription: "Wähle deinen Easeful Pro Plan für unbegrenzte Finanzplanung.",
    loadingText: "Wird geladen…",
    planDesc: "Unbegrenzte Szenarien, alle Funktionen, jederzeit kündbar.",
    billingCycleAriaLabel: "Abrechnungszeitraum",
    yearlyLabel: "Jährlich",
    monthlyLabel: "Monatlich",
    perYear: "/Jahr",
    perMonth: "/Monat",
    continueBtn: "Weiter zur Zahlung",
    trustText: "Gesichert durch Stripe · Jederzeit kündbar",
    consentBefore: "Ich habe die ",
    consentTermsLabel: "Nutzungsbedingungen",
    consentAnd: " und ",
    consentPrivacyLabel: "Datenschutzerklärung",
    consentError: "Du musst den Nutzungsbedingungen und der Datenschutzerklärung zustimmen, um fortzufahren.",
    alreadyActiveHeading: "Du hast bereits Pro",
    alreadyActiveSub: "Dein Easeful Pro Abonnement ist aktiv.",
    manageSubBtn: "Abonnement verwalten",
    openAppBtn: "App öffnen",
    processingText: "Weiterleitung zur sicheren Zahlung…",
    errorHeading: "Etwas ist schiefgelaufen",
    errorDefault: "Bitte versuche es erneut oder kontaktiere den Support.",
    retryBtn: "Erneut versuchen",
    backToPricingBtn: "Zurück zu den Preisen",
    saveBadgePrefix: "Spare",
  },
  es: {
    pageTitle: "Mejora a Pro – Easeful",
    pageDescription: "Elige tu plan Easeful Pro y obtén planificación financiera ilimitada.",
    loadingText: "Cargando…",
    planDesc: "Escenarios ilimitados, todas las funciones, cancela cuando quieras.",
    billingCycleAriaLabel: "Ciclo de facturación",
    yearlyLabel: "Anual",
    monthlyLabel: "Mensual",
    perYear: "/año",
    perMonth: "/mes",
    continueBtn: "Continuar al pago",
    trustText: "Pagos seguros con Stripe · Cancela cuando quieras",
    consentBefore: "He leído y acepto los ",
    consentTermsLabel: "Términos de servicio",
    consentAnd: " y la ",
    consentPrivacyLabel: "Política de privacidad",
    consentError: "Debes aceptar los Términos de servicio y la Política de privacidad para continuar.",
    alreadyActiveHeading: "Ya tienes Pro",
    alreadyActiveSub: "Tu suscripción a Easeful Pro está activa.",
    manageSubBtn: "Gestionar suscripción",
    openAppBtn: "Abrir la app",
    processingText: "Redirigiendo al pago seguro…",
    errorHeading: "Algo ha salido mal",
    errorDefault: "Por favor, inténtalo de nuevo o contacta con soporte.",
    retryBtn: "Intentar de nuevo",
    backToPricingBtn: "Volver a precios",
    saveBadgePrefix: "Ahorra",
  },
};

// ── Success page ──────────────────────────────────────────────────────────────

export type SuccessT = {
  pageTitle: string;
  pageDescription: string;
  heading: string;
  subActivating: string;
  hint: string;
  openAppBtn: string;
  note: string;
  intervalYear: string;
  intervalMonth: string;
};

export const successTranslations: Record<Locale, SuccessT> = {
  en: {
    pageTitle: "Subscription confirmed – Easeful",
    pageDescription: "Your Easeful Pro subscription is active. Welcome to Pro.",
    heading: "You're all set!",
    subActivating: "Your Easeful Pro subscription is being activated.",
    hint: "This usually takes just a few seconds.",
    openAppBtn: "Open app",
    note: "Your subscription is managed from the app.",
    intervalYear: "yearly",
    intervalMonth: "monthly",
  },
  hr: {
    pageTitle: "Pretplata potvrđena – Easeful",
    pageDescription: "Tvoja Easeful Pro pretplata je aktivna.",
    heading: "Sve je spremno!",
    subActivating: "Tvoja Easeful Pro pretplata se aktivira.",
    hint: "Ovo obično traje samo nekoliko sekundi.",
    openAppBtn: "Otvori aplikaciju",
    note: "Pretplatom upravljaš iz aplikacije.",
    intervalYear: "godišnja",
    intervalMonth: "mjesečna",
  },
  de: {
    pageTitle: "Abonnement bestätigt – Easeful",
    pageDescription: "Dein Easeful Pro Abonnement ist aktiv.",
    heading: "Alles bereit!",
    subActivating: "Dein Easeful Pro Abonnement wird aktiviert.",
    hint: "Das dauert normalerweise nur wenige Sekunden.",
    openAppBtn: "App öffnen",
    note: "Dein Abonnement wird über die App verwaltet.",
    intervalYear: "jährliche",
    intervalMonth: "monatliche",
  },
  es: {
    pageTitle: "Suscripción confirmada – Easeful",
    pageDescription: "Tu suscripción a Easeful Pro está activa.",
    heading: "¡Todo listo!",
    subActivating: "Tu suscripción a Easeful Pro se está activando.",
    hint: "Esto suele tardar solo unos segundos.",
    openAppBtn: "Abrir la app",
    note: "Tu suscripción se gestiona desde la app.",
    intervalYear: "anual",
    intervalMonth: "mensual",
  },
};

// ── Cancel page ───────────────────────────────────────────────────────────────

export type CancelT = {
  pageTitle: string;
  pageDescription: string;
  heading: string;
  sub: string;
  tryAgainBtn: string;
  backToPricingBtn: string;
};

export const cancelTranslations: Record<Locale, CancelT> = {
  en: {
    pageTitle: "Checkout cancelled – Easeful",
    pageDescription: "Your checkout was not completed. No payment was made.",
    heading: "Checkout was not completed",
    sub: "No payment was made and your plan has not changed.",
    tryAgainBtn: "Try again",
    backToPricingBtn: "Back to pricing",
  },
  hr: {
    pageTitle: "Naplata otkazana – Easeful",
    pageDescription: "Tvoja naplata nije dovršena. Nije izvršeno nijedno plaćanje.",
    heading: "Naplata nije dovršena",
    sub: "Nije izvršeno nijedno plaćanje i tvoj plan se nije promijenio.",
    tryAgainBtn: "Pokušaj ponovo",
    backToPricingBtn: "Natrag na cijene",
  },
  de: {
    pageTitle: "Checkout abgebrochen – Easeful",
    pageDescription: "Dein Checkout wurde nicht abgeschlossen. Es wurde keine Zahlung vorgenommen.",
    heading: "Checkout nicht abgeschlossen",
    sub: "Es wurde keine Zahlung vorgenommen und dein Plan hat sich nicht geändert.",
    tryAgainBtn: "Erneut versuchen",
    backToPricingBtn: "Zurück zu den Preisen",
  },
  es: {
    pageTitle: "Pago cancelado – Easeful",
    pageDescription: "Tu pago no se completó. No se realizó ningún cargo.",
    heading: "El pago no se completó",
    sub: "No se realizó ningún cargo y tu plan no ha cambiado.",
    tryAgainBtn: "Intentar de nuevo",
    backToPricingBtn: "Volver a precios",
  },
};

// ── Manage page ───────────────────────────────────────────────────────────────

export type ManageT = {
  pageTitle: string;
  pageDescription: string;
  loadingText: string;
  noSubHeading: string;
  noSubSub: string;
  upgradeBtn: string;
  seePricingBtn: string;
  errorHeading: string;
  errorSub: string;
  retryBtn: string;
  backToPricingBtn: string;
};

export const manageTranslations: Record<Locale, ManageT> = {
  en: {
    pageTitle: "Manage subscription – Easeful",
    pageDescription: "Manage your Easeful Pro subscription.",
    loadingText: "Opening subscription management…",
    noSubHeading: "No active subscription",
    noSubSub: "You don't have a Pro subscription yet.",
    upgradeBtn: "Upgrade to Pro",
    seePricingBtn: "See pricing",
    errorHeading: "Something went wrong",
    errorSub: "Unable to open the billing portal. Please try again.",
    retryBtn: "Try again",
    backToPricingBtn: "Back to pricing",
  },
  hr: {
    pageTitle: "Upravljanje pretplatom – Easeful",
    pageDescription: "Upravljaj svojom Easeful Pro pretplatom.",
    loadingText: "Otvaranje upravljanja pretplatom…",
    noSubHeading: "Nema aktivne pretplate",
    noSubSub: "Još nemaš Pro pretplatu.",
    upgradeBtn: "Nadogradi na Pro",
    seePricingBtn: "Pogledaj cijene",
    errorHeading: "Nešto je pošlo po krivu",
    errorSub: "Nije moguće otvoriti portal za naplatu. Pokušaj ponovo.",
    retryBtn: "Pokušaj ponovo",
    backToPricingBtn: "Natrag na cijene",
  },
  de: {
    pageTitle: "Abonnement verwalten – Easeful",
    pageDescription: "Verwalte dein Easeful Pro Abonnement.",
    loadingText: "Abonnementverwaltung wird geöffnet…",
    noSubHeading: "Kein aktives Abonnement",
    noSubSub: "Du hast noch kein Pro-Abonnement.",
    upgradeBtn: "Auf Pro upgraden",
    seePricingBtn: "Preise ansehen",
    errorHeading: "Etwas ist schiefgelaufen",
    errorSub: "Das Abrechnungsportal konnte nicht geöffnet werden. Bitte versuche es erneut.",
    retryBtn: "Erneut versuchen",
    backToPricingBtn: "Zurück zu den Preisen",
  },
  es: {
    pageTitle: "Gestionar suscripción – Easeful",
    pageDescription: "Gestiona tu suscripción a Easeful Pro.",
    loadingText: "Abriendo gestión de suscripción…",
    noSubHeading: "Sin suscripción activa",
    noSubSub: "Aún no tienes una suscripción Pro.",
    upgradeBtn: "Mejorar a Pro",
    seePricingBtn: "Ver precios",
    errorHeading: "Algo ha salido mal",
    errorSub: "No se pudo abrir el portal de facturación. Por favor, inténtalo de nuevo.",
    retryBtn: "Intentar de nuevo",
    backToPricingBtn: "Volver a precios",
  },
};
