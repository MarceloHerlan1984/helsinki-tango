import { lazy, Suspense } from "react";
import BookingModal from "@/components/BookingModal";
import StudioWeekCalendar from "@/components/calendar/StudioWeekCalendar";
import { BOOKING_SERVICES } from "@/config/booking";
import { useStudioOnline } from "@/lib/studioApi";
import type { Lang } from "@/lib/studioBooking";

const StudioBooking = lazy(() => import("./StudioBooking"));

/** Availability section: the booking form, or calendar + Tally when it is off. */
const StudioAvailability = ({
  language,
  buttonLabel,
}: {
  language: Lang;
  buttonLabel: string;
}) => {
  const online = useStudioOnline();
  if (online)
    return (
      <Suspense fallback={<div className="min-h-[600px]" />}>
        <StudioBooking lang={language} />
      </Suspense>
    );
  return (
    <>
      <StudioWeekCalendar sources={["studio", "events"]} language={language} />
      <div className="mt-16">
        <BookingModal
          service={BOOKING_SERVICES.studio}
          trigger={
            <button className="flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
              {buttonLabel}
            </button>
          }
        />
      </div>
    </>
  );
};

export default StudioAvailability;
