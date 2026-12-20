import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Section from "@/components/Section";
import SEO from "@/components/SEO";

const CALENDAR_ID =
  "71d8442f7ba6c748480aeabb71dbcec26e29ad33d976fbd6b97bf813af897c76@group.calendar.google.com";

const calendarUrl = (mode: "WEEK" | "AGENDA") =>
  `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(CALENDAR_ID)}&ctz=Europe/Helsinki&hl=en&mode=${mode}&wkst=2&showTitle=0&showPrint=0&showCalendars=0&showTz=0`;

const StudioCalendar = () => {
  return (
    <>
      <SEO
        title="Studio Availability | Tango Club Helsinki"
        description="Check available and reserved times for the Tango Club Helsinki dance studio in Pasila. View the up-to-date weekly calendar and contact us to request a booking."
        path="/studio-calendar"
      />
      <Header />

      <main>
        <Section className="py-20 lg:py-32">
          <div className="w-full max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 text-sm uppercase tracking-[0.35em] text-muted-foreground">
                Studio
              </p>
              <h1 className="mb-10 text-5xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-7xl">
                Studio Availability
              </h1>
              <p className="text-lg leading-8 text-muted-foreground md:text-xl">
                Coloured blocks show reserved times. Blank spaces are available.
              </p>
              <p className="mt-5 text-lg leading-8 text-muted-foreground md:text-xl">
                Found an available time?{" "}
                <Link
                  to="/contact"
                  className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                  Contact us to request a booking
                </Link>
                .
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
              <iframe
                title="Studio availability calendar, agenda view"
                src={calendarUrl("AGENDA")}
                className="h-[700px] w-full md:hidden"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <iframe
                title="Studio availability calendar, weekly view"
                src={calendarUrl("WEEK")}
                className="hidden h-[800px] w-full md:block"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
};

export default StudioCalendar;
