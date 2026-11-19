import { test, expect } from "@playwright/test";
import { beginnerCourse } from "../src/data/beginnerCourse";

test("the featured beginner course has eight weekly 60-minute classes and no prerequisites", () => {
  expect(beginnerCourse.title).toBe("Tango Beginners Course – 8 weeks");
  expect(beginnerCourse.duration).toBe("8 weekly classes of 60 minutes");
  expect(beginnerCourse.requirement).toBe("No partner and no experience needed");
});

test("the Thursday group runs from 7 January to 25 February 2027", () => {
  expect(beginnerCourse.groups[0]).toMatchObject({
    day: "Thursdays",
    time: "18:00–19:00",
    startLabel: "7 January 2027",
    lastClassLabel: "25 February 2027",
    earlyBirdDeadline: "24 December 2026",
  });
});

test("the Sunday group runs from 10 January to 28 February 2027", () => {
  expect(beginnerCourse.groups[1]).toMatchObject({
    day: "Sundays",
    time: "15:00–16:00",
    startLabel: "10 January 2027",
    lastClassLabel: "28 February 2027",
    earlyBirdDeadline: "27 December 2026",
  });
});

test("the early bird is €120 and the regular course price is €150", () => {
  expect(beginnerCourse.earlyBirdPrice).toBe(120);
  expect(beginnerCourse.earlyBirdPricePerClass).toBe(15);
  expect(beginnerCourse.regularPrice).toBe(150);
});

test("the course teaches the requested curriculum for social dancing", () => {
  expect(beginnerCourse.curriculum).toEqual([
    "Walking",
    "Basic step",
    "Ocho forward and back",
    "Barrida",
    "Sandwich",
    "Half turns to the right and left",
    "Calesita",
  ]);
  expect(beginnerCourse.goal).toBe("Be ready to dance socially after 2 months");
  expect(beginnerCourse.includes).toBe("Progress follow-up and weekly practicas");
});

test("registration and location use the supplied contact details", () => {
  expect(beginnerCourse.registrationEmail).toBe("tangoclubhelsinki@gmail.com");
  expect(beginnerCourse.location).toBe(
    "Kuortaneenkatu 13, 2nd floor, 00520 Helsinki",
  );
});
