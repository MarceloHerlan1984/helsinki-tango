import { test, expect } from "@playwright/test";
import { asWeeklyClasses, buildIcs, googleCalendarUrl, outlookCalendarUrl } from "../src/lib/calendarLinks";
import { courseCalendarEvent, courseCalendarGroups } from "../src/data/beginnerCourseShare";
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

test("a multi-week course page becomes weekly classes, not one long block", () => {
  const event = asWeeklyClasses({
    title: "Neotango – 5-Week Intensive Course",
    start: "2027-01-10T11:30:00.000Z",
    end: "2027-02-07T13:00:00.000Z",
  });
  const google = new URL(googleCalendarUrl(event));
  expect(google.searchParams.get("dates")).toBe("20270110T113000Z/20270110T130000Z");
  expect(google.searchParams.get("recur")).toBe("RRULE:FREQ=WEEKLY;COUNT=5");
  const ics = buildIcs(event);
  expect(ics).toContain("DTSTART;TZID=Europe/Helsinki:20270110T133000");
  expect(ics).toContain("DTEND;TZID=Europe/Helsinki:20270110T150000");
});

test("a course across the DST change keeps its class length and count", () => {
  const event = asWeeklyClasses({
    title: "Course",
    start: "2027-03-14T13:30:00+02:00",
    end: "2027-04-11T15:00:00+03:00",
  });
  expect(event.weeklyCount).toBe(5);
  expect(new Date(event.end!).toISOString()).toBe("2027-03-14T13:00:00.000Z");
});

test("a festival weekend stays one entry", () => {
  const event = {
    title: "Tango weekend",
    start: "2027-01-15T18:00:00+02:00",
    end: "2027-01-17T23:00:00+02:00",
  };
  expect(asWeeklyClasses(event)).toEqual(event);
});

test("the beginners course page offers one weekly entry per group", () => {
  const title = "Tango Beginners Course – 8 weeks | Spring Season 2027";
  const groups = courseCalendarGroups(title, "2027-01-07T16:00:00.000Z")!;
  expect(groups.map((g) => g.label)).toEqual(["Thursdays", "Sundays"]);
  expect(groups.map((g) => g.event.weeklyCount)).toEqual([8, 8]);
  expect(courseCalendarGroups(title, "2027-09-02T15:00:00.000Z")).toBeUndefined();
});
