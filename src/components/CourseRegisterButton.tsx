import BookingButton from "@/components/BookingButton";
import { BOOKING_SERVICES } from "@/config/booking";
import {
  beginnerCourse,
  isEarlyBird,
  type CourseGroup,
} from "@/data/beginnerCourse";
import { courseCalendarEvent, courseShare } from "@/data/beginnerCourseShare";
import { beginnerCourseCopy } from "@/data/beginnerCourseCopy";
import type { Locale } from "@/config/i18nRoutes";
import { cn } from "@/lib/utils";

interface CourseRegisterButtonProps {
  group: CourseGroup;
  locale?: Locale;
  /** Short label for rows that already name the day. */
  short?: boolean;
  className?: string;
}

/** Opens the registration form for one group of the beginner course. */
export default function CourseRegisterButton({
  group,
  locale = "en",
  short = false,
  className,
}: CourseRegisterButtonProps) {
  const copy = beginnerCourseCopy[locale];
  const text = copy.groups[group.day];
  const label = `${copy.register} – ${text.buttonDay}`;
  const { earlyBirdPrice, regularPrice } = beginnerCourse;

  return (
    <BookingButton
      service={BOOKING_SERVICES.beginnerCourse}
      // Sent to Tally in English from both languages, so answers read the same.
      eventTitle={`${beginnerCourse.title} (${group.day})`}
      eventDate={group.startLabel}
      eventTime={group.time}
      eventId={`beginner-course-${group.day.toLowerCase()}`}
      price={
        isEarlyBird(group)
          ? `Early bird €${earlyBirdPrice} until ${group.earlyBirdDeadline}, then €${regularPrice}`
          : `€${regularPrice}`
      }
      title={`${copy.title} (${text.day})`}
      calendarEvent={courseCalendarEvent(group, locale)}
      share={courseShare(group, locale)}
      description={`${text.day} ${text.time}, ${text.starts.toLowerCase()}. ${copy.completeForm}`}
      trigger={
        <button
          type="button"
          aria-label={label}
          className={cn(
            "inline-flex justify-center items-center text-[1.5rem] font-medium px-8 h-[48px] rounded-full bg-foreground text-background hover:opacity-90 transition-opacity",
            className,
          )}
        >
          {short ? copy.register : label}
        </button>
      }
    />
  );
}
