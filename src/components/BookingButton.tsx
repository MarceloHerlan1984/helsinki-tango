import { ReactNode } from "react";
import BookingModal from "@/components/BookingModal";
import { BookingService } from "@/config/booking";
import { cn } from "@/lib/utils";

interface BookingButtonProps {
  /** Service context passed to the Tally form. */
  service?: BookingService;
  children?: ReactNode;
  className?: string;
  /** Provide a fully custom trigger element instead of the default button. */
  trigger?: ReactNode;
  title?: string;
  description?: string;
}

const defaultCls =
  "inline-flex justify-center items-center text-[1.5rem] font-medium px-6 h-[48px] rounded-full border border-border text-foreground hover:bg-foreground hover:text-background transition-colors";

const BookingButton = ({
  service,
  children = "Book now",
  className,
  trigger,
  title,
  description,
}: BookingButtonProps) => (
  <BookingModal
    service={service}
    title={title}
    description={description}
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
