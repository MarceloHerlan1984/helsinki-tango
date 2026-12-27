import { ReactNode } from "react";
import BookingModal from "@/components/BookingModal";
import { BookingService } from "@/config/booking";
import type { BookingShare } from "@/components/BookingModal";
import type { CalendarEventInput } from "@/lib/calendarLinks";
import { cn } from "@/lib/utils";

interface BookingButtonProps {
  service?: BookingService;

  eventTitle?: string;
  eventDate?: string;
  eventTime?: string;
  eventId?: string;
  price?: string;

  children?: ReactNode;
  className?: string;
  trigger?: ReactNode;
  title?: string;
  description?: string;
  /** Offered after the form is sent. */
  calendarEvent?: CalendarEventInput;
  /** One calendar button per group, instead of one for the whole event. */
  calendarGroups?: { label: string; event: CalendarEventInput }[];
  share?: BookingShare;
}
const defaultCls =
  "inline-flex justify-center items-center text-[1.5rem] font-medium px-6 h-[48px] rounded-full border border-border text-foreground hover:bg-foreground hover:text-background transition-colors";

const BookingButton = ({
  service,
  eventTitle,
  eventDate,
  eventTime,
  eventId,
  price,
  children = "Book now",
  className,
  trigger,
  title,
  description,
  calendarEvent,
  calendarGroups,
  share,
}: BookingButtonProps) => (
  <BookingModal
    service={service}
    eventTitle={eventTitle}
    eventDate={eventDate}
    eventTime={eventTime}
    eventId={eventId}
    price={price}
    title={title}
    description={description}
    calendarEvent={calendarEvent}
    calendarGroups={calendarGroups}
    share={share}
    trigger={
      trigger ?? (
        <button type="button" className={cn(defaultCls, className)}>
          {children}
        </button>
      )
    }
  />
);

export default BookingButton;
