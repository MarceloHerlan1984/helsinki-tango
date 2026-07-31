import React from "react";
import { Link } from "react-router-dom";
import BookingModal from "@/components/BookingModal";
import { BOOKING_SERVICES } from "@/config/booking";

export type CTA = {
  label: string;
  href?: string;
  external?: boolean;
  type?: "link" | "booking";
  service?: keyof typeof BOOKING_SERVICES;
};

export default function CTAButton({
  cta,
  variant,
  fullWidth,
}: {
  cta: CTA;
  variant: "primary" | "secondary";
  fullWidth?: boolean;
}) {
  const base = fullWidth ? "w-full " : "";

  const cls =
    base +
    (variant === "primary"
      ? "inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity"
      : "inline-flex items-center justify-center px-8 py-4 rounded-full border border-border text-[1.5rem] font-medium hover:bg-muted/40 transition-colors");

  // Tally booking CTA
  if (cta.type === "booking") {
    return (
      <BookingModal
        service={BOOKING_SERVICES[cta.service ?? "other"]}
        trigger={
          <button type="button" className={cls}>
            {cta.label}
          </button>
        }
      />
    );
  }

  // External link
  if (cta.external) {
    return (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        {cta.label}
      </a>
    );
  }

  // Internal link
  return (
    <Link to={cta.href ?? "#"} className={cls}>
      {cta.label}
    </Link>
  );
}
