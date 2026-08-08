import AppearOnScroll from "@/components/AppearOnScroll";
import BookingButton from "@/components/BookingButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Section from "@/components/Section";
import { BOOKING_SERVICES } from "@/config/booking";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { weddingFaq } from "@/data/wedding";
import SEO from "@/components/SEO";
import { Card } from "@/components/ui/card";
import FAQSection from "./FAQSection";
import { corporateFaqs } from "@/data/services";

function CorporateEntertainment() {
  return (
    <>
      <SEO
        title="Corporate Entertainment Helsinki | Argentine Tango Shows for Events"
        description="Professional Argentine tango shows and interactive performances for corporate events, Christmas parties, gala dinners and private  celebrations in Helsinki."
        path="/corporate-entertainment-helsinki"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id":
              "https://www.tangoclubhelsinki.com/corporate-entertainment-helsinki#service",

            name: "Corporate Entertainment in Helsinki",

            serviceType: "Corporate Entertainment",

            description:
              "Professional Argentine tango performances, interactive dance shows and tango workshops for corporate events, Christmas parties, gala dinners and private company celebrations in Helsinki.",

            url: "https://www.tangoclubhelsinki.com/corporate-entertainment-helsinki",

            areaServed: {
              "@type": "City",
              name: "Helsinki",
            },

            provider: {
              "@type": "DanceSchool",
              "@id": "https://www.tangoclubhelsinki.com/#dance-school",
              name: "Tango Club Helsinki",
              url: "https://www.tangoclubhelsinki.com",
            },

            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
              priceCurrency: "EUR",
              url: "https://www.tangoclubhelsinki.com/corporate-entertainment-helsinki",
            },

            image: "https://www.tangoclubhelsinki.com/og-image.jpg",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",

            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.tangoclubhelsinki.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Corporate Entertainment",
                item: "https://www.tangoclubhelsinki.com/corporate-entertainment-helsinki",
              },
            ],
          },
        ]}
      />
      <Header />
      <Section>
        <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground">
          Corporate Events
        </p>
        <h1 className="mt-6 text-[5rem] md:text-[8rem] lg:text-[8rem] font-semibold leading-[0.95] tracking-[-0.04em]">
          Corporate
          <br />
          Tango Shows
          <br />
          in Helsinki
        </h1>
        <p className="my-12 text-[2rem] leading-[1.8] text-muted-foreground">
          Create an unforgettable experience for your guests with elegant
          Argentine tango performances. We provide live dance entertainment,
          interactive tango experiences and customized performances for
          corporate events, Christmas parties, gala dinners, client events and
          company celebrations throughout Finland.
        </p>
        <BookingButton service={BOOKING_SERVICES.corporate}>
          Book a Tango Show
        </BookingButton>
      </Section>
      <Section className="pt-8">
        <AppearOnScroll>
          <img
            src="/corporate.jpeg"
            alt="Argentine tango performance at a corporate event in Helsinki"
            width={1600}
            height={900}
            loading="eager"
            className="w-full rounded-[var(--radius)] object-cover"
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground mb-6">
                Corporate Entertainment
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.02em] leading-[1.1]">
                An unforgettable experience for your guests
              </h2>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Argentine tango combines elegance, passion and world-class
                artistry. Whether you're planning a corporate party, Christmas
                celebration, client event or gala dinner, our performances
                create a unique atmosphere that captivates every audience.
              </p>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Every performance is tailored to your event. We can present a
                classic Argentine tango show, an energetic neotango performance,
                or invite your guests onto the dance floor with a fun
                interactive tango experience.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <img
              src="/classes/g23.jpg"
              alt="Professional Argentine tango performance at a corporate event"
              className="w-full rounded-[var(--radius)] object-cover"
            />
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="grid md:grid-cols-3 gap-8">
          <AppearOnScroll>
            <Card className="h-full p-10">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Elegant Performances
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Professional Argentine tango performances that bring elegance,
                passion and unforgettable moments to corporate events.
              </p>
            </Card>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <Card className="h-full p-10">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Interactive Experience
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Invite your guests onto the dance floor with a fun tango
                experience suitable for complete beginners.
              </p>
            </Card>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <Card className="h-full p-10">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Tailored for Your Event
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Every show is adapted to your venue, schedule, audience and the
                atmosphere you want to create.
              </p>
            </Card>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="text-center max-w-5xl mx-auto">
          <AppearOnScroll>
            <>
              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.02em] leading-[1.1]">
                Perfect for Every Corporate Event
              </h2>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Our tango performances and interactive experiences are suitable
                for many different types of events.
              </p>
            </>
          </AppearOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <Card className="p-8 text-center">Christmas Parties</Card>

            <Card className="p-8 text-center">Corporate Celebrations</Card>

            <Card className="p-8 text-center">Client Events</Card>

            <Card className="p-8 text-center">Gala Dinners</Card>

            <Card className="p-8 text-center">Award Ceremonies</Card>

            <Card className="p-8 text-center">Conferences</Card>

            <Card className="p-8 text-center">Networking Events</Card>

            <Card className="p-8 text-center">Product Launches</Card>
          </div>
        </div>
      </Section>
      <Section>
        <div className="max-w-7xl mx-auto">
          <AppearOnScroll>
            <div className="text-center max-w-4xl mx-auto">
              <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground">
                Our Services
              </p>

              <h2 className="mt-6 text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.02em] leading-[1.1]">
                Choose the Perfect Experience
              </h2>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                From elegant stage performances to interactive workshops, every
                experience is tailored to your event, audience and venue.
              </p>
            </div>
          </AppearOnScroll>

          <div className="grid lg:grid-cols-3 gap-10 mt-20">
            <AppearOnScroll>
              <Card className="p-10 h-full">
                <h3 className="text-[2.6rem] font-semibold mb-6">
                  Argentine Tango Show
                </h3>

                <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                  A captivating professional performance combining elegance,
                  connection and breathtaking choreography. Perfect for gala
                  dinners, company celebrations and client events.
                </p>
              </Card>
            </AppearOnScroll>

            <AppearOnScroll delay={100}>
              <Card className="p-10 h-full">
                <h3 className="text-[2.6rem] font-semibold mb-6">
                  Interactive Tango Experience
                </h3>

                <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                  After the performance, invite your guests to learn a few
                  simple tango steps in a relaxed and entertaining atmosphere.
                  No previous dance experience is required.
                </p>
              </Card>
            </AppearOnScroll>

            <AppearOnScroll delay={200}>
              <Card className="p-10 h-full">
                <h3 className="text-[2.6rem] font-semibold mb-6">
                  Team Building Workshop
                </h3>

                <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                  A fun and engaging activity that encourages communication,
                  collaboration and connection while introducing the basics of
                  Argentine tango.
                </p>
              </Card>
            </AppearOnScroll>
          </div>
        </div>
      </Section>
      <FAQSection
        title="Questions About Corporate Events?"
        description="Find answers to the most common questions about our corporate tango performances, interactive experiences and event bookings."
        faqs={corporateFaqs}
        bookingService={BOOKING_SERVICES.corporate}
        buttonText="Request a Quote"
      />
      <Footer />
    </>
  );
}

export default CorporateEntertainment;
