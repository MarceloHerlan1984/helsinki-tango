import { Link } from "react-router-dom";
import BookingButton from "@/components/BookingButton";
import { BOOKING_SERVICES } from "@/config/booking";
import type { DanceClass } from "@/data/classes";

interface WeeklyClassSlotProps {
  danceClass: DanceClass;
  registerLabel: string;
}

/** One class in the weekly schedule, with its own registration button. */
export default function WeeklyClassSlot({
  danceClass,
  registerLabel,
}: WeeklyClassSlotProps) {
  const { id, title, weekday, time, level, note, href } = danceClass;

  const details = (
    <>
      <p className="text-[1.2rem] uppercase tracking-[0.15rem] text-muted-foreground mb-2">
        {time}
      </p>
      <h4 className="text-[2.4rem] font-semibold leading-[1.3]">{title}</h4>
      <p className="mt-2 text-[1.4rem] text-muted-foreground">{level}</p>
      {note ? (
        <p className="mt-1 text-[1.4rem] font-medium text-accent">{note}</p>
      ) : null}
    </>
  );

  return (
    <div className="border-t border-border pt-5">
      {href ? (
        <Link to={href} className="block">
          {details}
        </Link>
      ) : (
        details
      )}
      <BookingButton
        // Only the 8-week course has its own details page.
        service={
          href ? BOOKING_SERVICES.beginnerCourse : BOOKING_SERVICES.weeklyClass
        }
        eventTitle={`${title} – ${weekday}`}
        eventDate={note ?? weekday}
        eventTime={time}
        eventId={`weekly-${id}`}
        description={[weekday, time, level, note].filter(Boolean).join(" · ")}
        trigger={
          <button
            type="button"
            aria-label={`${registerLabel}: ${title}, ${weekday} ${time}`}
            className="mt-4 inline-flex items-center justify-center h-[44px] px-6 rounded-full border border-foreground text-[1.4rem] font-medium text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            {registerLabel}
          </button>
        }
      />
    </div>
  );
}
