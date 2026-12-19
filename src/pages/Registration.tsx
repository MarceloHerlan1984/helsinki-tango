import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import BookingButton from "@/components/BookingButton";
import FeaturedBeginnerCourse from "@/components/FeaturedBeginnerCourse";
import WeeklySchedule from "@/components/WeeklySchedule";
import EditorialLink from "@/components/editorial/EditorialLink";
import { BOOKING_SERVICES } from "@/config/booking";
import { weeklyClasses } from "@/data/classes";

export default function Registration() {
  return (
    <>
      <SEO
        title="Registration — Tango Club Helsinki"
        description="Register for classes at Tango Club Helsinki."
        path="/registration"
        noIndex
      />
      <Header />


      <Section className="pt-20">
        <div className="w-full">
          <div className="w-full text-left">
            <AppearOnScroll delay={0}>
              <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
                Registration
              </p>
            </AppearOnScroll>
            <AppearOnScroll delay={100}>
              <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
                Register for our classes
              </h1>
            </AppearOnScroll>
            <p className="mt-6 text-[1.8rem] leading-[1.8] text-muted-foreground">
              Choose your class and tap Register. No partner needed.
            </p>
          </div>

        </div>
      </Section>

      <FeaturedBeginnerCourse compact />

      <Section>
        <h2 className="w-full pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]">
          Weekly Classes
        </h2>
        <WeeklySchedule classes={weeklyClasses} registerLabel="Register" />
      </Section>

      <Section>
        <div className="w-full text-left">
          <h2 className="text-[2.8rem] font-semibold leading-[1.2] mb-8">
            Not sure yet?
          </h2>
          <div className="flex flex-wrap items-center gap-8">
            <BookingButton service={BOOKING_SERVICES.tryOut}>
              Book a Try Out Class
            </BookingButton>
            <EditorialLink to="/private-tango-lesson">Private lessons</EditorialLink>
            <EditorialLink to="/events">Workshops and events</EditorialLink>
          </div>
        </div>
      </Section>

      <Footer />
    </>
  );
}
