import Footer from "@/components/Footer";
import Header from "@/components/Header";
import BookingModal from "@/components/BookingModal";
import { BOOKING_SERVICES } from "@/config/booking";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import GoogleCalendarEmbed from "@/components/GoogleCalendarEmbed";
import { GOOGLE_CALENDARS } from "@/config/calendars";
import { useState } from "react";
import StickyFeatureShowcase from "@/components/StickyFeatureShowcase";
import { studioFeatures, rentalHourlyRates } from "@/data/rentStudio";
import StudioGallery from "@/components/StudioGallery";
import { studioGallery } from "@/data/rentStudio";
import LocationSection from "@/components/LocationSection";
import { faqs } from "@/data/rentStudio";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Img from "@/components/Img";

const rentJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Helsinki — Dance Studio Rental",
  description:
    "A bright and fully equipped 84 m² dance studio with a professional wooden floor, mirrors, programmable LED lighting and a welcoming atmosphere. Perfect for dance classes, rehearsals, yoga, workshops, photography, filming and private events.",
  url: "https://www.tangoclubhelsinki.com/rent",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kuortaneenkatu 13, 2nd Floor",
    postalCode: "00520",
    addressLocality: "Helsinki",
    addressCountry: "FI",
  },
  geo: { "@type": "GeoCoordinates", latitude: 60.1963, longitude: 24.9388 },
  priceRange: `€${rentalHourlyRates.individual}–€${rentalHourlyRates.group} / hour on weekdays; custom pricing for weekends & events`,
  areaServed: "Helsinki",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Wooden dance floor" },
    { "@type": "LocationFeatureSpecification", name: "Wall mirrors" },
    { "@type": "LocationFeatureSpecification", name: "LED lighting" },
    { "@type": "LocationFeatureSpecification", name: "Private shower" },
  ],
};

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const photos = [
  "/classes/g9.jpg",
  "/classes/g17.jpg",
  "/classes/g18.jpg",

  "/classes/g20.jpg",
  "/classes/g21.jpg",
  "/classes/g14.jpg",
];

const tabs = [
  "Pricing",
  "Reservations",
  "Equipment",
  "General Info",
  "Photos",
  "Location",
];

function RentStudio() {
  const [activeTab, setActiveTab] = useState("Equipment");

  return (
    <>
      <SEO
        title={`Dance Studio Hire Helsinki – 84 m², from €${rentalHourlyRates.individual}/h`}
        description={`Rent an 84 m² dance studio in Pasila, Helsinki: wooden floor, mirrors, LED lighting. From €${rentalHourlyRates.individual}/h on weekdays. Classes, rehearsals, filming. Request a booking.`}
        path="/rent"
        jsonLd={[rentJsonLd, faqPageJsonLd]}
      />
      <Header />
      <section className="relative h-[70vh] min-h-[520px] md:h-[75vh] md:min-h-[650px] overflow-hidden w-full">
        <Img
          src="/heroRent.jpg"
          alt="84 m² dance studio for rent at Tango Club Helsinki"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          sizes="100vw"
        />

        {/* Dark gradient for better readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />

        <div className="relative h-full max-w-7xl mx-auto px-6 md:px-8 flex items-center">
          <div className="max-w-2xl text-white pt-10 md:pt-16">
            <h1 className="font-semibold tracking-tight leading-[0.9] text-[6.15rem]    max-w-[300px] md:max-w-none">
              Dance Studio Hire
              <br />
              & Rental in
              <br />
              Helsinki
            </h1>

            <p className="mt-5 md:mt-6 text-[1.05rem] sm:text-[2.15rem] md:text-[1.6rem] text-white/90 leading-7 md:leading-[1.6] max-w-[320px] md:max-w-xl">
              Looking for dance studio hire in Helsinki? Rent our bright 84 m²
              studio with a professional wooden floor, large mirrors,
              programmable LED lighting. Perfect for dance classes, workshops,
              rehearsals, yoga, pilates and private events.
            </p>

            <div className="mt-6 md:mt-7">
              <BookingModal
                service={BOOKING_SERVICES.studio}
                trigger={
                  <button className="inline-flex items-center justify-center px-7 py-3 md:px-8 md:py-4 rounded-full bg-white text-black text-[1.1rem] md:text-[1.5rem] font-medium hover:bg-white/90 transition-colors">
                    Rent Studio
                  </button>
                }
              />
            </div>
          </div>
        </div>
      </section>
      {/* THe Space */}

      <Section>
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              THE SPACE
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[7rem] leading-[1.05] tracking-tight">
              Flexible studio hire
              <br />
              for your work.
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
              Whether you are teaching, rehearsing, creating or bringing people
              together, the studio offers a comfortable and professional
              environment for movement-based activities and creative work in
              Helsinki.
            </p>
          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            <div>
              <h3 className="text-[2.4rem] font-medium">Dance Classes</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                A dedicated space for dance teachers and instructors to run
                regular classes, courses and small-group sessions.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">Rehearsals</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                A spacious environment for individual practice, choreography and
                group rehearsals.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">Workshops</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Suitable for workshops, masterclasses and other movement-focused
                sessions.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">Yoga & Movement</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                A calm and open setting for yoga, Pilates and other movement
                practices.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">
                Photography & Filming
              </h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                The open floor, mirrors and programmable lighting can also work
                well for photography and video productions.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">Private Events</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                A flexible venue for private gatherings, creative sessions and
                selected events.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* THe STUDIO */}

      <StickyFeatureShowcase
        eyebrow="THE STUDIO"
        heading={
          <>
            Everything you need
            <br />
            to create.
          </>
        }
        intro="An open 84 m² studio designed to give dancers, teachers and creative professionals the space and flexibility they need to work comfortably."
        features={studioFeatures}
      />

      <section className="py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl mb-20">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              SPACE & CAPACITY
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              How many people
              <br />
              can you fit?
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground">
              The 84 m² studio can accommodate different group sizes depending
              on the type of activity and the amount of movement required.
            </p>
          </div>

          <div className="border-y border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-6 border-b border-border text-[1.3rem] uppercase tracking-[0.15em] text-muted-foreground">
              <div>Activity</div>
              <div>Space / person</div>
              <div>Approx. capacity</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8 border-b border-border">
              <div className="text-[1.8rem] font-medium">
                Twerk / Commercial / Hip Hop
              </div>

              <div className="text-[1.7rem] text-muted-foreground">
                3.5–4.5 m² / person
              </div>

              <div className="text-[1.8rem] font-medium">16–24 people</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8 border-b border-border">
              <div className="text-[1.8rem] font-medium">Couple dance</div>

              <div className="text-[1.7rem] text-muted-foreground">
                7–9 m² / pair
              </div>

              <div className="text-[1.8rem] font-medium">
                8–11 pairs
                <span className="block text-[1.5rem] text-muted-foreground mt-1">
                  16–22 people
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8 border-b border-border">
              <div className="text-[1.8rem] font-medium">
                Latin solo / Show / Lyrical
              </div>

              <div className="text-[1.7rem] text-muted-foreground">
                4–5 m² / person
              </div>

              <div className="text-[1.8rem] font-medium">18–24 people</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8">
              <div className="text-[1.8rem] font-medium">
                Intense workout / HIIT dance
              </div>

              <div className="text-[1.7rem] text-muted-foreground">
                2–2.5 m² / person
              </div>

              <div className="text-[1.8rem] font-medium">15–30 people</div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-[1.8rem] md:text-[2rem] font-medium">
              Planning a larger class, workshop or event?
            </p>

            <p className="mt-3 text-[1.7rem] text-muted-foreground">
              Contact us and we'll help you determine whether the space is
              suitable for your group.
            </p>
          </div>
        </div>
      </section>
      <StudioGallery
        eyebrow="GALLERY"
        heading={
          <>
            See the space
            <br />
            in action.
          </>
        }
        intro="From focused training sessions to workshops and private events, the studio adapts to different ways of working, moving and creating."
        images={studioGallery}
        galleryLink={{
          label: "View More Photos",
          href: "/gallery",
        }}
      />

      {/* Pricing */}
      <section className="py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-8">
          {/* Heading */}
          <div className="max-w-3xl mb-20">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              PRICING
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              Simple,
              <br />
              transparent rates.
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
              Flexible studio rental for individuals, private lessons, dance
              teachers and groups. Weekday rates are kept simple, with custom
              pricing available for weekends and private events.
            </p>
          </div>

          {/* Pricing cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Group rental */}
            <div className="border border-border rounded-[var(--radius)] p-8 md:p-10 flex flex-col">
              <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-8">
                GROUP RENTAL
              </p>

              <div className="mb-8">
                <span className="font-serif text-[4.5rem] md:text-[5rem] leading-none">
                  €{rentalHourlyRates.group}
                </span>

                <span className="text-[1.6rem] text-muted-foreground ml-2">
                  / hour
                </span>
              </div>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Weekday rental for dance classes, rehearsals, workshops and
                other group activities.
              </p>
            </div>

            {/* Individual / private lesson */}
            <div className="border border-border rounded-[var(--radius)] p-8 md:p-10 flex flex-col">
              <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-8">
                INDIVIDUAL / PRIVATE
              </p>

              <div className="mb-8">
                <span className="font-serif text-[4.5rem] md:text-[5rem] leading-none">
                  €{rentalHourlyRates.individual}
                </span>

                <span className="text-[1.6rem] text-muted-foreground ml-2">
                  / hour
                </span>
              </div>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Weekday studio use for individual training or private tango
                lessons.
              </p>
            </div>

            {/* Weekends / private events */}
            <div className="border border-border rounded-[var(--radius)] p-8 md:p-10 flex flex-col">
              <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-8">
                WEEKENDS & EVENTS
              </p>

              <div className="mb-8">
                <span className="font-serif text-[3.8rem] md:text-[4.2rem] leading-none">
                  Custom
                </span>

                <span className="block text-[1.6rem] text-muted-foreground mt-2">
                  pricing
                </span>
              </div>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Weekend bookings, private events and special requests are priced
                according to the type and duration of the booking.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-col items-center text-center">
            <p className="text-[1.8rem] md:text-[2rem] font-medium">
              Not sure which option is right for you?
            </p>

            <p className="mt-3 text-[1.7rem] leading-[1.7] text-muted-foreground max-w-2xl">
              Tell us what you need and we'll get back to you with availability
              and pricing.
            </p>

            <BookingModal
              service={BOOKING_SERVICES.studio}
              trigger={
                <button className="mt-8 inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
                  Request a Booking
                </button>
              }
            />
          </div>
        </div>
      </section>

      {/* Who Can Rent */}
      <section className="py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-8">
          {/* Heading */}
          <div className="max-w-3xl mb-20">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              WHO CAN RENT THE STUDIO
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              More than
              <br />a dance studio.
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
              The studio is available for individuals, instructors, creative
              professionals, organizations and groups looking for a bright,
              flexible space in Helsinki.
            </p>
          </div>

          {/* Use cases */}
          <div className="grid md:grid-cols-2 border-t border-border">
            {/* Dance teachers */}
            <div className="py-10 md:pr-12 border-b md:border-r border-border">
              <p className="text-[1.4rem] uppercase tracking-[0.2em] text-muted-foreground mb-5">
                01
              </p>

              <h3 className="font-serif text-[3.2rem] md:text-[4rem] leading-tight">
                Dance teachers
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Teach your own classes, private lessons or workshops in a
                professional dance environment.
              </p>
            </div>

            {/* Private lessons */}
            <div className="py-10 md:pl-12 border-b border-border">
              <p className="text-[1.4rem] uppercase tracking-[0.2em] text-muted-foreground mb-5">
                02
              </p>

              <h3 className="font-serif text-[3.2rem] md:text-[4rem] leading-tight">
                Private lessons
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                A comfortable and private space for one-to-one training,
                coaching and dance lessons.
              </p>
            </div>

            {/* Workshops */}
            <div className="py-10 md:pr-12 border-b md:border-r border-border">
              <p className="text-[1.4rem] uppercase tracking-[0.2em] text-muted-foreground mb-5">
                03
              </p>

              <h3 className="font-serif text-[3.2rem] md:text-[4rem] leading-tight">
                Workshops
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Host dance workshops, intensive training sessions and small
                group events.
              </p>
            </div>

            {/* Rehearsals */}
            <div className="py-10 md:pl-12 border-b border-border">
              <p className="text-[1.4rem] uppercase tracking-[0.2em] text-muted-foreground mb-5">
                04
              </p>

              <h3 className="font-serif text-[3.2rem] md:text-[4rem] leading-tight">
                Rehearsals
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Use the open floor for choreography, rehearsals, auditions and
                creative movement projects.
              </p>
            </div>

            {/* Photography & filming */}
            <div className="py-10 md:pr-12 border-b md:border-r border-border">
              <p className="text-[1.4rem] uppercase tracking-[0.2em] text-muted-foreground mb-5">
                05
              </p>

              <h3 className="font-serif text-[3.2rem] md:text-[4rem] leading-tight">
                Photography & filming
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                A spacious and adaptable setting for photo shoots, video
                production, dance content and creative projects.
              </p>
            </div>

            {/* Corporate events */}
            <div className="py-10 md:pl-12 border-b border-border">
              <p className="text-[1.4rem] uppercase tracking-[0.2em] text-muted-foreground mb-5">
                06
              </p>

              <h3 className="font-serif text-[3.2rem] md:text-[4rem] leading-tight">
                Corporate events
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Bring your team together for movement sessions, creative
                activities, workshops or private events.
              </p>
            </div>
          </div>

          {/* CTA */}
        </div>
      </section>

      <LocationSection />

      {/* How It Works */}
      <section className="py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-8">
          {/* Heading */}
          <div className="max-w-3xl mb-20">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              HOW IT WORKS
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              Book the space.
              <br />
              Keep it simple.
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
              Tell us what you need, choose your preferred date and time, and
              we'll get back to you with availability and pricing.
            </p>
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 border-t border-border">
            {/* Step 1 */}
            <div className="py-10 md:pr-10 md:border-r border-border">
              <span className="font-serif text-[3rem] text-muted-foreground">
                01
              </span>

              <h3 className="mt-8 text-[2.8rem] md:text-[3.2rem] font-medium">
                Request
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Fill in our booking form with your preferred date, time and type
                of activity.
              </p>
            </div>

            {/* Step 2 */}
            <div className="py-10 md:px-10 md:border-r border-border">
              <span className="font-serif text-[3rem] text-muted-foreground">
                02
              </span>

              <h3 className="mt-8 text-[2.8rem] md:text-[3.2rem] font-medium">
                Confirm
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                We'll check the studio's availability and get back to you with
                the details and pricing.
              </p>
            </div>

            {/* Step 3 */}
            <div className="py-10 md:pl-10">
              <span className="font-serif text-[3rem] text-muted-foreground">
                03
              </span>

              <h3 className="mt-8 text-[2.8rem] md:text-[3.2rem] font-medium">
                Use the studio
              </h3>

              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Once your booking is confirmed, you're ready to use the space
                for your class, lesson, rehearsal or event.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16">
            <BookingModal
              service={BOOKING_SERVICES.studio}
              trigger={
                <button className="flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
                  Request a Booking
                </button>
              }
            />
          </div>
        </div>
      </section>
      {/* Availability */}
      <section
        id="availability"
        className="py-32 md:py-40 border-t border-border scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl mb-16">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              AVAILABILITY
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              When is the
              <br />
              studio free?
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
              Coloured blocks are our classes, events and existing bookings.
              Empty slots are free to book. Found a time that works? Send us a
              booking request.
            </p>
          </div>

          <GoogleCalendarEmbed
            calendars={[GOOGLE_CALENDARS.studio, GOOGLE_CALENDARS.events]}
            desktopMode="WEEK"
            language="en"
            title="Studio availability calendar"
          />

          <div className="mt-16">
            <BookingModal
              service={BOOKING_SERVICES.studio}
              trigger={
                <button className="flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
                  Request a Booking
                </button>
              }
            />
          </div>
        </div>
      </section>
      {/* Rental Conditions */}
      <section className="py-32 md:py-40 border-t border-border">
        <div className="max-w-7xl mx-auto px-8">
          {/* Heading */}
          <div className="max-w-4xl mb-20">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              RENTAL CONDITIONS
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              Simple rules.
              <br />
              Shared space.
            </h2>
          </div>

          {/* Content */}
          <div className="max-w-5xl border-t border-border">
            {/* Booking */}
            <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 py-10 border-b border-border">
              <h3 className="text-[1.6rem] uppercase tracking-[0.2em] font-medium">
                Booking
              </h3>

              <div className="space-y-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                <p>
                  Booking requests are made through our online booking form.
                </p>

                <p>Availability is confirmed before the rental is finalized.</p>

                <p>
                  For recurring bookings, workshops or longer-term rentals,
                  please contact us directly.
                </p>
              </div>
            </div>

            {/* Cancellation */}
            <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 py-10 border-b border-border">
              <h3 className="text-[1.6rem] uppercase tracking-[0.2em] font-medium">
                Cancellation
              </h3>

              <div className="space-y-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                <p>
                  Bookings can be cancelled free of charge up to 24 hours before
                  the scheduled rental.
                </p>

                <p>
                  Cancellations made less than 24 hours before the booking,
                  including same-day cancellations, are charged in full.
                </p>
              </div>
            </div>

            {/* Studio rules */}
            <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 py-10 border-b border-border">
              <h3 className="text-[1.6rem] uppercase tracking-[0.2em] font-medium">
                Studio rules
              </h3>

              <div className="space-y-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                <p>
                  Only clean indoor shoes or socks are allowed on the dance
                  floor.
                </p>

                <p>
                  Renters are responsible for leaving the studio clean and in
                  good condition.
                </p>

                <p>
                  Renters are responsible for any damage caused during their
                  rental.
                </p>

                <p>
                  Personal belongings, equipment or props should not be left in
                  the studio after the rental.
                </p>

                <p>Smoking, open flames and incense are not permitted.</p>

                <p>
                  The studio may only be used during the booked rental period.
                </p>
              </div>
            </div>

            {/* After use */}
            <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 py-10 border-b border-border">
              <h3 className="text-[1.6rem] uppercase tracking-[0.2em] font-medium">
                After use
              </h3>

              <div className="space-y-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                <p>
                  Please leave the studio in the same condition in which you
                  found it.
                </p>

                <p>
                  Dispose of any rubbish and return equipment to its original
                  place.
                </p>

                <p>
                  Make sure lights and other equipment are switched off when
                  leaving.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <Section>
          <div className="text-center w-full max-w-[80rem] mx-auto">
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
              Questions About Renting the Studio?
            </h2>

            <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
              Find answers to the most common questions about renting our 84 m²
              dance studio in Helsinki, including pricing, capacity, bookings,
              equipment, cancellations and studio rules.
            </p>
          </div>
        </Section>

        {/* FAQ Accordion */}
        <Section>
          <div className="max-w-[80rem] w-full mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-border"
                >
                  <AccordionTrigger className="text-[1.8rem] font-medium text-left hover:no-underline py-8 w-full">
                    {faq.question}
                  </AccordionTrigger>

                  <div className="[&>[data-state=closed]]:hidden">
                    <AccordionContent
                      forceMount
                      className="text-[1.8rem] leading-[1.9] text-muted-foreground pb-8 w-full"
                    >
                      {faq.answer}
                    </AccordionContent>
                  </div>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>

        {/* Still Have Questions */}
        <Section>
          <div className="text-center max-w-[70rem] mx-auto border-t border-border pt-[4rem]">
            <h3 className="text-[3.2rem] font-semibold leading-[1.2] mb-8">
              Still have questions?
            </h3>

            <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
              Not sure if the studio is suitable for your activity or need a
              different arrangement? Send us a message and we'll be happy to
              help.
            </p>

            <BookingModal
              service={BOOKING_SERVICES.studio}
              trigger={
                <button className="inline-block px-8 py-3 text-[1.6rem] font-medium bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity">
                  Request a Booking
                </button>
              }
            />
          </div>
        </Section>
      </div>

      <Footer />
    </>
  );
}

export default RentStudio;
