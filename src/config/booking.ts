import type { Locale } from "@/config/i18nRoutes";

/**
 * Request Booking form
 */
export const REQUEST_BOOKING_FORM_URL = "https://tally.so/r/pbXqDq";

/**
 * Beginner Registration form
 */
export const BEGINNER_FORM_URL = "https://tally.so/r/q4qEb8";

/** Service values must match the option labels in the Tally form. */
export const BOOKING_SERVICES = {
  studio: "Studio Rental",
  private: "Private Tango Lesson",
  wedding: "Wedding Dance Choreography",
  corporate: "Corporate Event",
  other: "Other",

  tryOut: "Argentine Tango Try Out",
  beginnerCourse: "Beginner Course",
  intensive: "Beginner Intensive",
  weeklyClass: "Weekly Class",
} as const;

export type BookingService =
  (typeof BOOKING_SERVICES)[keyof typeof BOOKING_SERVICES];

/**
 * Texto por defecto de la cabecera del modal de reserva.
 *
 * Antes, un call site que no pasaba `title` y `description` abría el modal con la
 * cabecera vacía y dejaba el <iframe> sin atributo `title` (fallo de accesibilidad).
 * Ahora el modal siempre resuelve un texto: props explícitas > título del evento >
 * servicio > genérico. Las páginas pueden seguir pasando su propio texto.
 */
export type BookingCopy = { title: string; description: string };

const EN_COPY: Record<BookingService, BookingCopy> = {
  [BOOKING_SERVICES.studio]: {
    title: "Request a Studio Rental",
    description:
      "Tell us your preferred date, time and type of activity, and we'll check availability.",
  },
  [BOOKING_SERVICES.private]: {
    title: "Book a Private Tango Lesson",
    description:
      "Tell us about your experience and your goals, and we'll plan a lesson that fits you.",
  },
  [BOOKING_SERVICES.wedding]: {
    title: "Book Your First Wedding Dance Lesson",
    description:
      "Tell us about your wedding day and your music, and we'll design a first dance that fits you.",
  },
  [BOOKING_SERVICES.corporate]: {
    title: "Book a Tango Show",
    description:
      "Tell us about your event and we'll recommend the programme that suits your guests best.",
  },
  [BOOKING_SERVICES.other]: {
    title: "Request a Booking",
    description:
      "Send us your request and we'll get back to you as soon as possible.",
  },
  [BOOKING_SERVICES.tryOut]: {
    title: "Book a Try Out Class",
    description:
      "No partner and no previous experience needed. Tell us in the last field which day suits you, and we'll confirm your place.",
  },
  [BOOKING_SERVICES.beginnerCourse]: {
    title: "Sign Up for the Beginner Course",
    description:
      "Tell us which course suits your schedule and we'll confirm your place.",
  },
  [BOOKING_SERVICES.intensive]: {
    title: "Book a Beginner Intensive",
    description: "Reserve your place in the next monthly intensive workshop.",
  },
  [BOOKING_SERVICES.weeklyClass]: {
    title: "Register for a Weekly Class",
    description: "Complete the form below to reserve your place.",
  },
};

const FI_COPY: Record<BookingService, BookingCopy> = {
  [BOOKING_SERVICES.studio]: {
    title: "Pyydä studion varausta",
    description:
      "Kerro toivomasi päivämäärä, kellonaika ja toiminnan tyyppi, niin tarkistamme saatavuuden.",
  },
  [BOOKING_SERVICES.private]: {
    title: "Varaa tangon yksityistunti",
    description:
      "Kerro kokemuksestasi ja tavoitteistasi, niin suunnittelemme sinulle sopivan yksityistunnin.",
  },
  [BOOKING_SERVICES.wedding]: {
    title: "Varatkaa häätanssin ensimmäinen tunti",
    description:
      "Kertokaa hääpäivästänne ja musiikkitoiveistanne, niin suunnittelemme teille sopivan kokonaisuuden.",
  },
  [BOOKING_SERVICES.corporate]: {
    title: "Varatkaa tangoesitys",
    description:
      "Kertokaa tapahtumastanne, niin suosittelemme vieraillenne sopivinta ohjelmapakettia.",
  },
  [BOOKING_SERVICES.other]: {
    title: "Ota yhteyttä",
    description: "Lähetä viestisi, niin palaamme asiaan mahdollisimman pian.",
  },
  [BOOKING_SERVICES.tryOut]: {
    title: "Varaa tutustumistunti",
    description:
      "Et tarvitse paria tai aiempaa kokemusta. Kerro viimeisessä kentässä, mikä päivä sopii sinulle, niin vahvistamme paikkasi.",
  },
  [BOOKING_SERVICES.beginnerCourse]: {
    title: "Ilmoittaudu alkeiskurssille",
    description:
      "Kerro mikä kurssi sopii aikatauluusi, niin vahvistamme paikkasi.",
  },
  [BOOKING_SERVICES.intensive]: {
    title: "Varaa alkeisintensiivi",
    description:
      "Varaa paikkasi seuraavasta kuukausittaisesta intensiiviworkshopista.",
  },
  [BOOKING_SERVICES.weeklyClass]: {
    title: "Ilmoittaudu viikkotunnille",
    description: "Täytä lomake, niin varaamme paikkasi.",
  },
};

const GENERIC_COPY: Record<Locale, BookingCopy> = {
  en: EN_COPY[BOOKING_SERVICES.other],
  fi: FI_COPY[BOOKING_SERVICES.other],
};

const EVENT_DESCRIPTION: Record<Locale, string> = {
  en: "Complete the form below to reserve your place.",
  fi: "Täytä lomake, niin varaamme paikkasi.",
};

export const resolveBookingCopy = (
  locale: Locale,
  service?: BookingService,
  eventTitle?: string,
): BookingCopy => {
  if (eventTitle) {
    return { title: eventTitle, description: EVENT_DESCRIPTION[locale] };
  }
  const byService = locale === "fi" ? FI_COPY : EN_COPY;
  return (service && byService[service]) ?? GENERIC_COPY[locale];
};

export const buildTallyEmbedUrl = (
  service?: BookingService,
  eventTitle?: string,
  eventDate?: string,
  eventTime?: string,
  eventId?: string,
  price?: string,
) => {
  const isBeginnerForm =
    service === BOOKING_SERVICES.tryOut ||
    service === BOOKING_SERVICES.beginnerCourse ||
    service === BOOKING_SERVICES.intensive ||
    service === BOOKING_SERVICES.weeklyClass;

  const baseUrl = isBeginnerForm ? BEGINNER_FORM_URL : REQUEST_BOOKING_FORM_URL;

  const params = new URLSearchParams({
    alignLeft: "1",
    hideTitle: "1",
    dynamicHeight: "1",
  });

  if (service) {
    params.set("service", service);
    params.set("interest", service);
  }

  // Every answer names what it is for, also from the general try-out buttons.
  const event =
    eventTitle ?? (service === BOOKING_SERVICES.tryOut && "Try Out Class");
  if (event) params.set("event", event);
  if (eventDate) params.set("date", eventDate);
  if (eventTime) params.set("time", eventTime);
  if (eventId) params.set("eventId", eventId);
  if (price) params.set("price", price);

  // The /embed/ address applies the layout options above and tells this page,
  // through postMessage, when the form has been sent.
  const embedUrl = baseUrl.replace("tally.so/r/", "tally.so/embed/");
  return `${embedUrl}?${params.toString().replace(/\+/g, "%20")}`;
};
