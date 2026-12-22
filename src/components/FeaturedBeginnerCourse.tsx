import Section from "@/components/Section";
import CourseRegisterButton from "@/components/CourseRegisterButton";
import InviteFriend from "@/components/InviteFriend";
import { courseShare } from "@/data/beginnerCourseShare";
import EditorialCard from "@/components/editorial/EditorialCard";
import { beginnerCourse, isEarlyBird } from "@/data/beginnerCourse";
import { beginnerCourseCopy } from "@/data/beginnerCourseCopy";
import type { Locale } from "@/config/i18nRoutes";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";
const muted = "text-[1.7rem] leading-[1.8] text-muted-foreground";

interface FeaturedBeginnerCourseProps {
  locale?: Locale;
  /** Only the two groups, without the curriculum and details cards. */
  compact?: boolean;
}

export default function FeaturedBeginnerCourse({
  locale = "en",
  compact = false,
}: FeaturedBeginnerCourseProps) {
  const copy = beginnerCourseCopy[locale];

  return (
    <Section>
      <div className="w-full text-left">
        <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
          {copy.eyebrow}
        </p>
        <h2 className={sectionTitle}>{copy.title}</h2>
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
          {copy.intro}
        </p>
      </div>

      <div className="grid w-full gap-8 lg:grid-cols-2 text-left">
        {beginnerCourse.groups.map((group) => {
          const text = copy.groups[group.day];
          return (
            <EditorialCard key={group.label}>
              <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
                {text.label}
              </p>
              <h3 className="text-[2.8rem] font-semibold leading-[1.2] mb-5">
                {text.day} · {text.time}
              </h3>
              <p className={`${muted} mb-2`}>{text.starts}</p>
              <p className={`${muted} mb-8`}>{text.lastClass}</p>
              {isEarlyBird(group) ? (
                <>
                  <p className="text-[2rem] font-semibold mb-2">
                    {copy.earlyBird}
                  </p>
                  <p className="text-[1.6rem] leading-[1.8] text-muted-foreground mb-2">
                    {text.registerBy}
                  </p>
                  <p className={muted}>{copy.regular}</p>
                </>
              ) : (
                <p className="text-[2rem] font-semibold">{copy.priceOnly}</p>
              )}
              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4">
                <CourseRegisterButton
                  group={group}
                  locale={locale}
                  className="w-full sm:w-auto"
                />
                <InviteFriend
                  {...courseShare(group, locale)}
                  className="h-[48px] text-[1.5rem]"
                />
              </div>
            </EditorialCard>
          );
        })}
      </div>

      {compact ? null : (
        <div className="grid w-full gap-8 lg:grid-cols-2 text-left mt-8">
          <EditorialCard>
            <h3 className="text-[2.8rem] font-semibold leading-[1.2] mb-6">
              {copy.learnTitle}
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-[1.7rem] leading-[1.8] text-muted-foreground marker:text-foreground">
              {copy.curriculum.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={`${muted} mt-8`}>{copy.goal}</p>
          </EditorialCard>

          <EditorialCard>
            <h3 className="text-[2.8rem] font-semibold leading-[1.2] mb-6">
              {copy.detailsTitle}
            </h3>
            <p className={`${muted} mb-6`}>{copy.includes}</p>
            <p className={`${muted} mb-2`}>{copy.registration}</p>
            <a
              href={`mailto:${beginnerCourse.registrationEmail}`}
              className="inline-block text-[1.7rem] leading-[1.8] font-medium break-all mb-6 hover:underline"
            >
              {beginnerCourse.registrationEmail}
            </a>
            <p className={`${muted} mb-2`}>{copy.locationLabel}</p>
            <p className={muted}>{copy.location}</p>
          </EditorialCard>
        </div>
      )}
    </Section>
  );
}
