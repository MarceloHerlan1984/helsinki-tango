/**
 * Public Google Calendars shown on the website, read through /api/calendar
 * (api/calendar.ts holds the Google calendar IDs).
 *
 * - events: classes, courses, workshops, milongas and festivals, with names.
 *   Google Calendar "Tango Club Helsinki – Events" (neotangohelsinki@gmail.com).
 * - studio: other studio bookings (rentals etc.). Shown only as "Booked".
 *   Google Calendar "Sala Tango Club - ocupada".
 *
 * The /calendar page shows `events`. The rental pages show both together,
 * so renters see every hour the studio is taken.
 */
export const CALENDAR_SOURCES = {
  events: { color: "#8E24AA", details: true },
  studio: { color: "#5C6B8A", details: false },
} as const;

export type CalendarKey = keyof typeof CALENDAR_SOURCES;
