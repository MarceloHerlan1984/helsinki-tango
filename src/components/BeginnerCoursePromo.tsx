import CourseRegisterButton from "@/components/CourseRegisterButton";
import InviteFriend from "@/components/InviteFriend";
import { courseShare } from "@/data/beginnerCourseShare";
import { beginnerCourse, isEarlyBird } from "@/data/beginnerCourse";
import { beginnerCourseCopy } from "@/data/beginnerCourseCopy";
import type { Locale } from "@/config/i18nRoutes";

/** Home page hero card: the groups that have not started yet. */
export default function BeginnerCoursePromo({
  locale = "en",
}: {
  locale?: Locale;
}) {
  const copy = beginnerCourseCopy[locale];
  const upcoming = beginnerCourse.groups.filter(
    (group) => new Date(group.startDate).getTime() > Date.now(),
  );
  if (upcoming.length === 0) return null;

  return (
    <div className="max-w-[58rem] rounded-[var(--radius)] border border-border bg-card p-6 md:p-8 mb-8 text-left">
      <h2 className="text-[2rem] font-semibold leading-[1.3]">{copy.title}</h2>
      <ul className="mt-4">
        {upcoming.map((group) => {
          const text = copy.groups[group.day];
          return (
            <li
              key={group.day}
              className="flex items-center justify-between gap-4 border-t border-border py-4 last:pb-0"
            >
              <div>
                <p className="text-[1.6rem] font-medium leading-[1.4]">
                  {text.day} {text.time}
                </p>
                <p className="text-[1.4rem] leading-[1.5] text-muted-foreground">
                  {text.starts}
                </p>
                <p className="text-[1.4rem] leading-[1.5] text-accent">
                  {isEarlyBird(group) ? text.earlyBirdUntil : copy.priceOnly}
                </p>
              </div>
              <CourseRegisterButton
                group={group}
                locale={locale}
                short
                className="shrink-0 px-6"
              />
            </li>
          );
        })}
      </ul>
      <InviteFriend
        {...courseShare(upcoming[0], locale)}
        className="mt-5 h-[44px] w-full sm:w-auto text-[1.5rem] px-6"
      />
    </div>
  );
}
