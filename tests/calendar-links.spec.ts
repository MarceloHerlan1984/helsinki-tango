import { test, expect } from "@playwright/test";
import { buildIcs, googleCalendarUrl, outlookCalendarUrl } from "../src/lib/calendarLinks";
import { courseCalendarEvent } from "../src/data/beginnerCourseShare";
import { beginnerCourse } from "../src/data/beginnerCourse";

test("a course group goes into the calendar as 8 weekly classes", () => {
  const event = courseCalendarEvent(beginnerCourse.groups[0]);
  const google = new URL(googleCalendarUrl(event));
  expect(google.searchParams.get("recur")).toBe("RRULE:FREQ=WEEKLY;COUNT=8");
  expect(google.searchParams.get("dates")).toBe("20270107T160000Z/20270107T170000Z");
  expect(buildIcs(event)).toContain("RRULE:FREQ=WEEKLY;COUNT=8");
  expect(outlookCalendarUrl(event)).toBeNull();
});

test("a single event has no repeat rule", () => {
  const event = { title: "Milonga", start: "2027-01-16T20:00:00+02:00" };
  expect(new URL(googleCalendarUrl(event)).searchParams.get("recur")).toBeNull();
  expect(buildIcs(event)).not.toContain("RRULE");
  expect(outlookCalendarUrl(event)).not.toBeNull();
});
