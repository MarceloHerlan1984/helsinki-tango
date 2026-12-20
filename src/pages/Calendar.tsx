import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import GoogleCalendarEmbed from "@/components/GoogleCalendarEmbed";
import { GOOGLE_CALENDARS } from "@/config/calendars";

const Calendar = () => {
  return (
    <>
      <SEO
        title="Tango Calendar Helsinki | Tango Club Helsinki"
        description="All Tango Club Helsinki classes, courses, workshops, milongas and festivals in one monthly calendar. See what's on at our studio in Pasila, Helsinki."
        path="/calendar"
      />
      <Header />

      <main>
        <Section className="py-20 lg:py-32">
          <div className="w-full max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 text-[1.4rem] uppercase tracking-[0.35em] text-muted-foreground">
                What's on
              </p>
              <h1 className="mb-10 font-serif text-[4.5rem] leading-[1.05] tracking-tight md:text-[6.5rem]">
                Calendar
              </h1>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Weekly classes, courses, workshops, milongas and festivals at
                Tango Club Helsinki. Click an event to see its details.
              </p>
              <p className="mt-5 text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Want to join?{" "}
                <Link
                  to="/registration"
                  className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                  Register here
                </Link>{" "}
                or{" "}
                <Link
                  to="/events"
                  className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                  see all events
                </Link>
                .
              </p>
            </div>

            <div className="mt-12">
              <GoogleCalendarEmbed
                calendars={[GOOGLE_CALENDARS.events]}
                desktopMode="MONTH"
                language="en"
                title="Tango Club Helsinki events calendar"
              />
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
};

export default Calendar;
