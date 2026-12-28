import { cloneElement, type ReactElement } from "react";
import BookingModal from "@/components/BookingModal";
import { BOOKING_SERVICES } from "@/config/booking";
import { useStudioOnline } from "@/lib/studioApi";

/**
 * Booking button of the rental pages: goes to the calendar when online
 * booking is on, and opens the Tally form when it is not.
 */
const StudioRentButton = ({
  trigger,
  target,
}: {
  trigger: ReactElement<{ onClick?: () => void }>;
  /** id of the availability section on this page */
  target: string;
}) => {
  const online = useStudioOnline();
  if (!online)
    return <BookingModal service={BOOKING_SERVICES.studio} trigger={trigger} />;
  return cloneElement(trigger, {
    onClick: () => document.getElementById(target)?.scrollIntoView(),
  });
};

export default StudioRentButton;
