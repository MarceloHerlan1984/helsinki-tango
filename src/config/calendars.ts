/**
 * Public Google Calendars shown on the website.
 *
 * - events: classes, courses, workshops, milongas and festivals, with names.
 *   Owned by neotangohelsinki@gmail.com, public with full event details.
 * - studio: other studio bookings (rentals etc.), public as free/busy only.
 *
 * The /calendar page shows `events`. The rental pages show both together,
 * so renters see every hour the studio is taken.
 */
export const GOOGLE_CALENDARS = {
  events: {
    id: "cc8c935c81f68c7884f0cd56184cb4d27307334a0b2cedccefb71bc7de3bb6d3@group.calendar.google.com",
    color: "#8E24AA",
  },
  studio: {
    id: "71d8442f7ba6c748480aeabb71dbcec26e29ad33d976fbd6b97bf813af897c76@group.calendar.google.com",
    color: "#3F51B5",
  },
} as const;
