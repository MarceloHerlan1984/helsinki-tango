import ICAL from "ical.js";

/**
 * GET /api/calendar?cal=events|studio&start=ISO&end=ISO
 *
 * Reads a public Google Calendar (iCal feed), expands recurring events in the
 * requested range and returns them as FullCalendar event JSON.
 *
 * Times are returned as Helsinki wall-clock time without an offset, so every
 * visitor sees the studio's local times wherever they are.
 *
 * The studio calendar only exposes busy time: titles, descriptions and
 * locations are never sent to the browser.
 */

export const CALENDARS = {
  events: {
    id: "cc8c935c81f68c7884f0cd56184cb4d27307334a0b2cedccefb71bc7de3bb6d3@group.calendar.google.com",
    details: true,
  },
  studio: {
    id: "71d8442f7ba6c748480aeabb71dbcec26e29ad33d976fbd6b97bf813af897c76@group.calendar.google.com",
    details: false,
  },
} as const;

export type CalendarKey = keyof typeof CALENDARS;

const TIME_ZONE = "Europe/Helsinki";
const MAX_RANGE_DAYS = 120;
const MAX_OCCURRENCES_PER_SERIES = 2000;

export type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  allDay: boolean;
  description?: string;
  location?: string;
};

const wallClock = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/** Date -> "YYYY-MM-DDTHH:mm:ss" in Helsinki time, no offset. */
export const toHelsinkiLocal = (date: Date) => {
  const p = Object.fromEntries(
    wallClock.formatToParts(date).map(({ type, value }) => [type, value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;
};

const formatTime = (time: ICAL.Time) =>
  time.isDate ? time.toString() : toHelsinkiLocal(time.toJSDate());

const json = (body: unknown, status = 200, cache = true) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cache
        ? "public, max-age=60, s-maxage=300, stale-while-revalidate=900"
        : "no-store",
    },
  });

export const expandEvents = (
  ics: string,
  rangeStart: Date,
  rangeEnd: Date,
  withDetails: boolean,
): CalendarEvent[] => {
  const root = new ICAL.Component(ICAL.parse(ics));

  for (const tz of root.getAllSubcomponents("vtimezone")) {
    ICAL.TimezoneService.register(tz);
  }

  const vevents = root.getAllSubcomponents("vevent");
  const masters = new Map<string, ICAL.Event>();
  const exceptions: ICAL.Event[] = [];

  for (const vevent of vevents) {
    const event = new ICAL.Event(vevent);
    if (vevent.getFirstPropertyValue("status") === "CANCELLED") {
      if (event.isRecurrenceException()) exceptions.push(event);
      continue;
    }
    if (event.isRecurrenceException()) exceptions.push(event);
    else masters.set(event.uid, event);
  }

  for (const exception of exceptions) {
    masters.get(exception.uid)?.relateException(exception);
  }

  const out: CalendarEvent[] = [];
  const startMs = rangeStart.getTime();
  const endMs = rangeEnd.getTime();

  const push = (
    item: ICAL.Event,
    start: ICAL.Time,
    end: ICAL.Time,
    key: string,
  ) => {
    if (item.component.getFirstPropertyValue("status") === "CANCELLED") return;
    if (start.toJSDate().getTime() >= endMs) return;
    if (end.toJSDate().getTime() <= startMs) return;
    const event: CalendarEvent = {
      id: key,
      title: withDetails ? item.summary || "" : "",
      start: formatTime(start),
      end: formatTime(end),
      allDay: start.isDate,
    };
    if (withDetails) {
      if (item.description) event.description = item.description;
      if (item.location) event.location = item.location;
    }
    out.push(event);
  };

  for (const event of masters.values()) {
    if (!event.isRecurring()) {
      push(event, event.startDate, event.endDate, event.uid);
      continue;
    }
    const iterator = event.iterator();
    let next: ICAL.Time | null;
    let count = 0;
    while ((next = iterator.next()) && count < MAX_OCCURRENCES_PER_SERIES) {
      count += 1;
      if (next.toJSDate().getTime() >= endMs) break;
      const details = event.getOccurrenceDetails(next);
      push(
        details.item,
        details.startDate,
        details.endDate,
        `${event.uid}_${next.toString()}`,
      );
    }
  }

  return out.sort((a, b) => a.start.localeCompare(b.start));
};

/** Events of one calendar in a range. Also used by the studio booking API. */
export const loadCalendar = async (
  key: CalendarKey,
  start: Date,
  end: Date,
): Promise<CalendarEvent[]> => {
  const { id, details } = CALENDARS[key];
  const response = await fetch(
    `https://calendar.google.com/calendar/ical/${encodeURIComponent(id)}/public/basic.ics`,
  );
  if (!response.ok) throw new Error(`Calendar feed returned ${response.status}`);
  return expandEvents(await response.text(), start, end, details);
};

export async function GET(request: Request) {
  const url = new URL(request.url);
  const key = url.searchParams.get("cal") as CalendarKey | null;
  if (!key || !(key in CALENDARS)) {
    return json({ error: "Unknown calendar" }, 400, false);
  }

  const now = Date.now();
  const start = new Date(url.searchParams.get("start") ?? now);
  const end = new Date(
    url.searchParams.get("end") ?? now + 35 * 24 * 60 * 60 * 1000,
  );
  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end <= start ||
    end.getTime() - start.getTime() > MAX_RANGE_DAYS * 24 * 60 * 60 * 1000
  ) {
    return json({ error: "Invalid range" }, 400, false);
  }

  try {
    return json(await loadCalendar(key, start, end));
  } catch (error) {
    console.error("calendar feed failed", key, error);
    return json({ error: "Calendar feed unavailable" }, 502, false);
  }
}
