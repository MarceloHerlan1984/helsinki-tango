import React from "react";
import Section from "./Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
function microCTA() {
  return (
    <Section className="py-14">
      <div className="flex flex-col items-center gap-6 text-center">
        <p className="text-[2rem] text-muted-foreground max-w-[60rem]">
          Curious to see what your first tango class feels like?
        </p>
        <Link
          to="/registration"
          className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full bg-background text-foreground hover:opacity-90 transition-opacity"
        >
          Book Your First Class
        </Link>
      </div>
    </Section>
  );
}

export default microCTA;
