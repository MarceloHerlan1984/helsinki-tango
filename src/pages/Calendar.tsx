import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import MonthSchedule from "@/components/calendar/MonthSchedule";

const linkCls =
  "font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-60";

const whatsOn = [
  {
    title: "Weekly classes & courses",
    text: "Argentine tango and neotango classes for beginners, improvers and advanced dancers, plus 8-week beginners courses. No partner or previous experience needed.",
    links: [
      { to: "/classes", label: "Tango classes" },
      { to: "/beginners", label: "Start as a beginner" },
    ],
  },
  {
    title: "Milongas",
    text: "Our social tango nights with guest DJs, from traditional milongas to neolongas, plus special anniversary and Ystävänpäivä milongas.",
    links: [{ to: "/milongas", label: "Milongas in Helsinki" }],
  },
  {
    title: "Workshops & festivals",
    text: "Tango weekends with international teachers and festivals such as Neotango Experience Helsinki.",
    links: [{ to: "/events", label: "All events" }],
  },
  {
    title: "Private lessons & studio hire",
    text: "Need a time of your own? Book a private tango lesson, or rent the studio when it is free.",
    links: [
      { to: "/private-tango-lesson", label: "Private lessons" },
      { to: "/rent", label: "Rent the studio" },
    ],
  },
];

const Calendar = () => {
  return (
    <>
      <SEO
        title="Tango Calendar Helsinki – Classes, Milongas & Events"
        description="Every Argentine tango and neotango class, course, workshop, milonga and festival at Tango Club Helsinki in one calendar. Studio in Pasila, Helsinki."
        path="/calendar"
      />
      <Header />

      {/* Phones show the calendar first, filling the screen. */}
      <main className="flex flex-col md:block">
        <Section className="order-2 py-20 md:order-none lg:py-32">
          <div className="w-full max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 text-[1.4rem] uppercase tracking-[0.35em] text-muted-foreground">
                What's on
              </p>
              <h1 className="mb-10 font-serif text-[4.5rem] leading-[1.05] tracking-tight md:text-[6.5rem]">
                Tango Calendar Helsinki
              </h1>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Every Argentine tango and neotango class, beginners course,
                workshop, milonga and festival at Tango Club Helsinki, in one
                calendar. Click an event to see its times, prices and details.
              </p>
              <p className="mt-5 text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Want to join?{" "}
                <Link to="/registration" className={linkCls}>
                  Register here
                </Link>{" "}
                or{" "}
                <Link to="/events" className={linkCls}>
                  see all events
                </Link>
                .
              </p>
            </div>
          </div>
        </Section>

        <div className="order-1 mx-auto w-full max-w-[130rem] md:order-none md:-mt-4 md:px-8 md:pb-20 lg:-mt-16 lg:pb-32">
          <MonthSchedule language="en" />
        </div>

        <section className="order-3 border-t border-border py-32 md:order-none md:py-40">
          <div className="mx-auto max-w-7xl px-8">
            <div className="mb-16 max-w-3xl">
              <p className="mb-6 text-[1.4rem] uppercase tracking-[0.35em] text-muted-foreground">
                IN THE CALENDAR
              </p>
              <h2 className="font-serif text-[4.5rem] leading-[1.05] tracking-tight md:text-[6.5rem]">
                Tango in Helsinki,
                <br />
                all year round
              </h2>
            </div>

            <div className="grid border-t border-border md:grid-cols-2">
              {whatsOn.map((item, i) => (
                <div
                  key={item.title}
                  className={`border-b border-border py-10 ${
                    i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"
                  }`}
                >
                  <h3 className="text-[2.6rem] font-medium leading-[1.2] md:text-[3rem]">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                    {item.text}
                  </p>
                  <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[1.6rem]">
                    {item.links.map((link) => (
                      <Link key={link.to} to={link.to} className={linkCls}>
                        {link.label}
                      </Link>
                    ))}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-20 max-w-3xl">
              <h2 className="font-serif text-[3.6rem] leading-[1.1] tracking-tight md:text-[4.8rem]">
                Where to find us
              </h2>
              <p className="mt-8 text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                All classes, milongas and workshops take place at Tango Club
                Helsinki, Kuortaneenkatu 13 B, 2nd floor, 00520 Helsinki. The
                studio is in Pasila, easy to reach by public transport and a
                short walk from Pasila Station.{" "}
                <Link to="/contact" className={linkCls}>
                  Contact us
                </Link>{" "}
                with any questions.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Calendar;
