export const beginnerCourse = {
  title: "Tango Beginners Course – 8 weeks",
  duration: "8 weekly classes of 60 minutes",
  requirement: "No partner and no experience needed",
  groups: [
    {
      label: "Group 1",
      day: "Thursdays",
      time: "18:00–19:00",
      startDate: "2027-01-07T18:00:00+02:00",
      startLabel: "7 January 2027",
      lastClassLabel: "25 February 2027",
      earlyBirdDeadline: "24 December 2026",
      earlyBirdEnds: "2026-12-24T23:59:59+02:00",
    },
    {
      label: "Group 2",
      day: "Sundays",
      time: "15:00–16:00",
      startDate: "2027-01-10T15:00:00+02:00",
      startLabel: "10 January 2027",
      lastClassLabel: "28 February 2027",
      earlyBirdDeadline: "27 December 2026",
      earlyBirdEnds: "2026-12-27T23:59:59+02:00",
    },
  ],
  endDate: "2027-02-28T16:00:00+02:00",
  curriculum: [
    "Walking",
    "Basic step",
    "Ocho forward and back",
    "Barrida",
    "Sandwich",
    "Half turns to the right and left",
    "Calesita",
  ],
  goal: "Be ready to dance socially after 2 months",
  includes: "Progress follow-up and weekly practicas",
  earlyBirdPrice: 120,
  earlyBirdPricePerClass: 15,
  regularPrice: 150,
  registrationEmail: "tangoclubhelsinki@gmail.com",
  location: "Kuortaneenkatu 13B, 2nd floor, 00520 Helsinki",
} as const;

export type CourseGroup = (typeof beginnerCourse.groups)[number];

/** The early bird price disappears from the site by itself after its deadline. */
export const isEarlyBird = (group: CourseGroup, now = Date.now()) =>
  now <= new Date(group.earlyBirdEnds).getTime();

export const beginnerCourseEvent = {
  id: "local-tango-beginners-course-8-weeks",
  href: "/beginner-classes",
  title: beginnerCourse.title,
  description: `${beginnerCourse.duration}. ${beginnerCourse.requirement}.`,
  date: beginnerCourse.groups[0].startDate,
  endDate: beginnerCourse.endDate,
  time: "18:00",
  location: beginnerCourse.location,
  image: "/classes/g10.jpg",
};
