import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { pricing, weeklyClasses } from "@/data/classes";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import FAQ from "./FAQ";
import {
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote, Star } from "lucide-react";
import CTA from "@/components/CTA";
import EditorialCard from "@/components/editorial/EditorialCard";
import { beginnerFaq, beginnerOptions } from "@/data/beginner";
import EditorialLink from "@/components/editorial/EditorialLink";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PhotGallery from "@/components/PhotGallery";
import BeginnerEvents from "@/components/BeginnerEvents";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";

const beginnersJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Beginner Argentine Tango Classes in Helsinki",
  description:
    "Beginner Argentine Tango classes in Helsinki for complete beginners. Learn the fundamentals of tango through try out classes, structured courses, intensive workshops and private lessons.",
  provider: {
    "@type": "Organization",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com",
  },
  areaServed: "Helsinki, Finland",
  inLanguage: "en",
  educationalLevel: "Beginner",
  teaches: [
    "Argentine Tango",
    "Walking",
    "Connection",
    "Posture",
    "Navigation",
    "Musicality",
    "Social Dancing",
  ],
};

function BeginnerClasses() {
  return (
    <>
      <SEO
        title="Beginner Argentine Tango Classes in Helsinki | Tango Club Helsinki"
        description="Start Argentine Tango in Helsinki with beginner courses, Try Out classes,monthly intensives and private lessons. No partner or previous experience required."
        path="/beginners"
        jsonLd={beginnersJsonLd}
      />
      {/* Hero */}
      <Header />
      <Section className="pt-20 md:pt-28">
        <p className="text-[1.3rem] uppercase tracking-[0.3rem] text-muted-foreground mb-8">
          Beginner Argentine Tango · Helsinki
        </p>

        <h1 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.1] tracking-[-0.01em] mb-8">
          Start Your Argentine Tango Journey
        </h1>

        <p className="max-w-[75rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Discover our beginner-friendly classes, Try Out sessions and intensive
          workshops. No previous experience needed and no partner required.
        </p>
      </Section>
      <BeginnerEvents />
      <Section>
        <h2 className={sectionTitle}>Beginner Classes & Workshops</h2>

        <div className="grid lg:grid-cols-3 gap-8">
          <EditorialCard>
            <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
              First Step
            </p>

            <h3 className="text-[2.8rem] font-semibold mb-5">Try Out Class</h3>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
              A relaxed introduction to Argentine Tango. Experience your first
              embrace, learn the basics and discover if tango is for you.
            </p>

            <EditorialLink to="/events">View Try Out Dates →</EditorialLink>
          </EditorialCard>

          <EditorialCard>
            <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
              Most Popular
            </p>

            <h3 className="text-[2.8rem] font-semibold mb-5">
              Beginner Course
            </h3>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
              A structured course where you learn walking, connection, posture,
              musicality and the foundations of Argentine Tango step by step.
            </p>

            <EditorialLink to="/classes">See Beginner Courses →</EditorialLink>
          </EditorialCard>

          <EditorialCard>
            <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
              Every Month
            </p>

            <h3 className="text-[2.8rem] font-semibold mb-5">
              Beginner Intensive
            </h3>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
              Focused workshops for beginners who prefer a longer learning
              session or want to progress faster.
            </p>

            <EditorialLink to="/events">Upcoming Intensives →</EditorialLink>
          </EditorialCard>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>How to Register</h2>

        <div className="max-w-[80rem]">
          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-10">
            Joining is simple. Choose the class or workshop that fits you best
            and follow the registration link. You can come alone or with a
            partner.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.4rem] font-semibold mb-3">
                1. Choose Your Class
              </h3>

              <p className="text-[1.7rem] text-muted-foreground">
                Select a Try Out Class, Beginner Course or Intensive Workshop.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-semibold mb-3">
                2. Register Online
              </h3>

              <p className="text-[1.7rem] text-muted-foreground">
                Complete the registration form and receive confirmation by
                email.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-semibold mb-3">
                3. Come and Enjoy Your First Tango Class
              </h3>

              <p className="text-[1.7rem] text-muted-foreground">
                Arrive a few minutes early, wear comfortable clothes and get
                ready to dance.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <div className="text-center py-20">
          <h2 className="text-[4rem] md:text-[5rem] font-semibold mb-8">
            Ready for Your First Tango Step?
          </h2>

          <p className="text-[1.8rem] text-muted-foreground mb-10">
            Join Tango Club Helsinki and discover the joy of Argentine Tango.
          </p>

          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href="/events"
              className="rounded-full bg-foreground text-background px-10 py-5 text-[1.7rem] transition-all hover:-translate-y-1"
            >
              Book a Try Out
            </a>

            <a
              href="/classes"
              className="rounded-full border border-border px-10 py-5 text-[1.7rem] transition-all hover:-translate-y-1"
            >
              View Classes
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

export default BeginnerClasses;
