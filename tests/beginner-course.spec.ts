import { test, expect } from "@playwright/test";
import { beginnerCourse, isEarlyBird } from "../src/data/beginnerCourse";
import { weeklyClasses } from "../src/data/classes";
import { weeklyClasses as weeklyClassesFI } from "../src/data/classesFI";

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
    "Kuortaneenkatu 13B, 2nd floor, 00520 Helsinki",
  );
});

const scheduleFor = (weekday: string) =>
  weeklyClasses
    .filter((danceClass) => danceClass.weekday === weekday)
    .map(({ title, time, level }) => ({ title, time, level }));

test("the January Tuesday schedule has technique and both Tango Barre sessions", () => {
  expect(scheduleFor("Tuesday")).toEqual([
    { title: "Women Technique", time: "16:00–17:00", level: "Beg/Int level" },
    { title: "Tango Barre", time: "17:00–18:00", level: "Beginner level" },
    {
      title: "Tango Barre Choreography",
      time: "18:00–19:30",
      level: "Advanced level",
    },
  ]);
});

test("the January Thursday schedule includes the eight-week course and improvers Neotango", () => {
  expect(scheduleFor("Thursday")).toEqual([
    {
      title: "Tango Beginners Course (8 weeks)",
      time: "18:00–19:00",
      level: "Beginners",
    },
    { title: "Neotango", time: "19:00–20:00", level: "Improvers" },
  ]);
});

test("the January Sunday schedule has advanced Barre at 13:30 and the second course group", () => {
  expect(scheduleFor("Sunday")).toEqual([
    { title: "Tango Barre", time: "13:30–15:00", level: "Advanced" },
    {
      title: "Tango Beginners Course (8 weeks)",
      time: "15:00–16:00",
      level: "Beginners",
    },
    { title: "Neotango", time: "16:00–17:00", level: "Beginner" },
    { title: "Tango Argentino", time: "17:00–18:00", level: "Int/Adv" },
  ]);
});

test("both weekly course slots link to the beginner course details", () => {
  const courseSlots = weeklyClasses.filter((danceClass) =>
    danceClass.title.includes("Tango Beginners Course"),
  );
  expect(courseSlots).toHaveLength(2);
  expect(
    courseSlots.map(({ time, level, note, href }) => ({
      time,
      level,
      note,
      href,
    })),
  ).toEqual([
    {
      time: "18:00–19:00",
      level: "Beginners",
      note: "Starts 7 January 2027",
      href: "/beginner-classes",
    },
    {
      time: "15:00–16:00",
      level: "Beginners",
      note: "Starts 10 January 2027",
      href: "/beginner-classes",
    },
  ]);
});

test("the Finnish schedule mirrors the new course slots and Sunday Barre time", () => {
  expect(
    weeklyClassesFI
      .filter((danceClass) => danceClass.href)
      .map(({ weekday, time, level, note, href }) => ({
        weekday,
        time,
        level,
        note,
        href,
      })),
  ).toEqual([
    {
      weekday: "Torstai",
      time: "klo 18.00–19.00",
      level: "Alkeistaso",
      note: "Alkaa 7.1.2027",
      href: "/fi/alkeiskurssit",
    },
    {
      weekday: "Sunnuntai",
      time: "klo 15.00–16.00",
      level: "Alkeistaso",
      note: "Alkaa 10.1.2027",
      href: "/fi/alkeiskurssit",
    },
  ]);
  expect(weeklyClassesFI.find((danceClass) => danceClass.id === "c6")?.time).toBe(
    "klo 13.30–15.00",
  );
});

test("each early bird price ends after its own deadline day in Helsinki", () => {
  const [thursday, sunday] = beginnerCourse.groups;
  const at = (iso: string) => new Date(iso).getTime();
  expect(isEarlyBird(thursday, at("2026-12-24T23:00:00+02:00"))).toBe(true);
  expect(isEarlyBird(thursday, at("2026-12-25T00:00:00+02:00"))).toBe(false);
  expect(isEarlyBird(sunday, at("2026-12-27T23:00:00+02:00"))).toBe(true);
  expect(isEarlyBird(sunday, at("2026-12-28T00:00:00+02:00"))).toBe(false);
});
