import { ReactNode, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  BookingService,
  buildTallyEmbedUrl,
} from "@/config/booking";

interface BookingModalProps {
  /** Element that opens the modal. */
  trigger: ReactNode;
  /** Optional service context, e.g. "Studio Rental". */
  service?: BookingService;
  title?: string;
  description?: string;
  /** Controlled usage (optional). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const BookingModal = ({
  trigger,
  service,
  title = "Request a Booking",
  description = "Tell us what you're looking for and we'll get back to you as soon as possible.",
  open,
  onOpenChange,
}: BookingModalProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;
  const setOpen = isControlled ? onOpenChange ?? (() => {}) : setInternalOpen;

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-[56rem] w-[calc(100vw-2rem)] max-h-[90dvh] overflow-y-auto overscroll-contain">
        <DialogHeader>
          <DialogTitle className="text-[2.6rem] font-semibold leading-tight">
            {title}
          </DialogTitle>
          <DialogDescription className="text-[1.5rem] leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>
        {isOpen && (
          <iframe
            key={service ?? "default"}
            src={buildTallyEmbedUrl(service)}
            title={title}
            loading="lazy"
            className="w-full h-[65dvh] md:h-[60vh] border-0 mt-2"
            allow="clipboard-write"
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
