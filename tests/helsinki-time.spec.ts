import { test, expect } from "@playwright/test";
import { fromHelsinki, helsinkiTime, toHelsinki } from "../src/lib/helsinkiTime";

test("events show Helsinki dates and times in any time zone", () => {
  expect(helsinkiTime("2027-01-07T18:00:00+02:00")).toBe("18:00");
  expect(helsinkiTime("2026-11-21T09:00:00.000Z")).toBe("11:00");
  expect(toHelsinki("2027-04-23T00:00:00+03:00").getDate()).toBe(23);
  expect(toHelsinki("2027-01-16").getDate()).toBe(16);
});

test("an event with only a day has no start time", () => {
  expect(helsinkiTime("2027-04-23T00:00:00+03:00")).toBeNull();
});

test("Helsinki clock times convert to the real instant in winter and summer", () => {
  expect(fromHelsinki("2027-01-16", 20).toISOString()).toBe("2027-01-16T18:00:00.000Z");
  expect(fromHelsinki("2027-04-24", 20).toISOString()).toBe("2027-04-24T17:00:00.000Z");
});
