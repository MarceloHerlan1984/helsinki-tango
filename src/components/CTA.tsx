import React from "react";
import Section from "./Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <Section className="py-24">
      <div className="relative overflow-hidden rounded-[var(--radius)]">
        {/* Background Image */}
        <img
          src="/classes/g9.jpg"
          alt="Argentine Tango class at Tango Club Helsinki"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Content */}
        <div className="relative z-10 flex min-h-[70rem] flex-col items-center justify-center px-8 text-center text-white">
          <p className="uppercase tracking-[0.35rem] text-[1.4rem] text-white/70">
            Ready to Begin?
          </p>

          <h2 className="mt-8 font-serif text-[5.6rem] md:text-[8rem] leading-[1.05] tracking-tight">
            Your tango journey
            <br />
            starts today.
          </h2>

          <p className="mt-10 max-w-[70rem] text-[2rem] leading-[1.9] text-white/80">
            Join Tango Club Helsinki and discover authentic Argentine Tango
            through weekly classes, private lessons, workshops and one of
            Finland's most welcoming tango communities.
          </p>

          <div className="mt-16 flex flex-col sm:flex-row gap-5">
            <Link
              to="/registration"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full bg-background text-foreground hover:opacity-90 transition-opacity"
            >
              Book Your First Class
            </Link>

            <Link
              to="/classes"
              className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full bg-background text-foreground hover:opacity-90 transition-opacity"
            >
              View Weekly Schedule
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default CTA;
