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
  resolveBookingCopy,
} from "@/config/booking";
import { localeOf } from "@/config/i18nRoutes";
import { useLocation } from "react-router-dom";

interface BookingModalProps {
  service?: BookingService;

  eventTitle?: string;
  eventDate?: string;
  eventTime?: string;
  eventId?: string;
  price?: string;

  trigger: ReactNode;

  title?: string;
  description?: string;
}

const BookingModal = ({
  service,
  eventTitle,
  eventDate,
  eventTime,
  eventId,
  price,
  trigger,
  title,
  description,
}: BookingModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  // Sin estos fallbacks, un call site que no pasa title/description abre el
  // modal con la cabecera vacía y deja el iframe sin nombre accesible.
  const fallback = resolveBookingCopy(localeOf(pathname), service, eventTitle);
  const resolvedTitle = title ?? fallback.title;
  const resolvedDescription = description ?? fallback.description;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="max-w-[56rem] w-[calc(100vw-2rem)] max-h-[90dvh] overflow-y-auto overscroll-contain">
        <DialogHeader>
          <DialogTitle className="text-[2.6rem] font-semibold leading-tight">
            {resolvedTitle}
          </DialogTitle>

          <DialogDescription className="text-[1.5rem] leading-relaxed">
            {resolvedDescription}
          </DialogDescription>
        </DialogHeader>

        {isOpen && (
          <iframe
            key={`${service}-${eventId ?? "default"}`}
            src={buildTallyEmbedUrl(
              service,
              eventTitle,
              eventDate,
              eventTime,
              eventId,
              price,
            )}
            title={resolvedTitle}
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
