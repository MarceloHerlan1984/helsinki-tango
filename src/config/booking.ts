/**
 * Centralized Tally booking form configuration.
 * Keep the form id / URL here only — never duplicate it in pages.
 */
export const TALLY_FORM_ID = "pbXqDq";
export const TALLY_FORM_URL = `https://tally.so/r/${TALLY_FORM_ID}`;

/** Service values must match the option labels in the Tally form. */
export const BOOKING_SERVICES = {
  studio: "Studio Rental",
  private: "Private Tango Lesson",
  wedding: "Wedding Dance Choreography",
  corporate: "Corporate Event",
  other: "Other",
} as const;

export type BookingService =
  (typeof BOOKING_SERVICES)[keyof typeof BOOKING_SERVICES];

/**
 * Builds the embeddable Tally URL, passing the service as a URL parameter
 * (Tally prefills matching hidden fields / choice questions).
 */
export const buildTallyEmbedUrl = (service?: BookingService) => {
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
  // Tally hidden fields expect spaces as %20 rather than +
  const query = params.toString().replace(/\+/g, "%20");
  return `${TALLY_FORM_URL}?${query}`;
};
