import { beginnerCourse, type CourseGroup } from "@/data/beginnerCourse";
import { beginnerCourseCopy } from "@/data/beginnerCourseCopy";
import type { Locale } from "@/config/i18nRoutes";
import { siteUrl, type CalendarEventInput } from "@/lib/calendarLinks";

export const coursePagePath = (locale: Locale) =>
  locale === "fi" ? "/fi/alkeiskurssit" : "/beginner-classes";

/** All 8 classes of one group, as one weekly repeating calendar entry. */
export const courseCalendarEvent = (
  group: CourseGroup,
  locale: Locale = "en",
): CalendarEventInput => {
  const copy = beginnerCourseCopy[locale];
  const text = copy.groups[group.day];
  return {
    title: `${copy.title} (${text.day})`,
    description: `${text.day} ${text.time}. ${copy.calendarNote}`,
    location: `Tango Club Helsinki, ${beginnerCourse.location}`,
    start: group.startDate,
    defaultDurationMinutes: 60,
    weeklyCount: 8,
    url: siteUrl(coursePagePath(locale)),
  };
};

/**
 * Calendar entries per group when an event page is this season's course.
 * The page has one start and one end date for two groups on different days.
 */
export const courseCalendarGroups = (title: string, start: string) => {
  const sameCourse =
    title.startsWith(beginnerCourse.title) &&
    new Date(start).getTime() ===
      new Date(beginnerCourse.groups[0].startDate).getTime();
  if (!sameCourse) return undefined;
  return beginnerCourse.groups.map((group) => ({
    label: group.day,
    event: courseCalendarEvent(group),
  }));
};

/** Ready-made message for inviting a friend to the same group. */
export const courseShare = (group: CourseGroup, locale: Locale = "en") => {
  const copy = beginnerCourseCopy[locale];
  const text = copy.groups[group.day];
  return {
    url: siteUrl(coursePagePath(locale)),
    title: copy.title,
    message: copy.shareMessage(`${text.day} ${text.time}`, text.starts),
    label: copy.bringFriend,
  };
};
