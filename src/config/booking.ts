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
} as const;

export type BookingService =
  (typeof BOOKING_SERVICES)[keyof typeof BOOKING_SERVICES];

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
    service === BOOKING_SERVICES.intensive;

  const baseUrl = isBeginnerForm ? BEGINNER_FORM_URL : REQUEST_BOOKING_FORM_URL;

  const params = new URLSearchParams({
    alignLeft: "1",
    hideTitle: "1",
    transparentBackground: "1",
    dynamicHeight: "1",
  });

  if (service) {
    params.set("service", service);
    params.set("interest", service);
  }

  if (eventTitle) params.set("event", eventTitle);
  if (eventDate) params.set("date", eventDate);
  if (eventTime) params.set("time", eventTime);
  if (eventId) params.set("eventId", eventId);
  if (price) params.set("price", price);

  return `${baseUrl}?${params.toString().replace(/\+/g, "%20")}`;
};
