import Footer from "@/components/Footer";
import Header from "@/components/Header";
import BookingModal from "@/components/BookingModal";
import { BOOKING_SERVICES } from "@/config/booking";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import { ReceiptCent } from "lucide-react";
import React, { useState } from "react";

const rentJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Tango Club Helsinki — Dance Studio Rental",
  description:
    "84 m² dance studio in Helsinki (Kuortaneenkatu 13) for rent. Wooden dance floor, mirrors, LED lighting, shower. Ideal for dance classes, rehearsals, workshops, filming and events.",
  url: "/rent",
  telephone: "",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kuortaneenkatu 13, 2nd Floor",
    postalCode: "00520",
    addressLocality: "Helsinki",
    addressCountry: "FI",
  },
  geo: { "@type": "GeoCoordinates", latitude: 60.1963, longitude: 24.9388 },
  priceRange: "€10–€20 / hour",
  areaServed: "Helsinki",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Wooden dance floor" },
    { "@type": "LocationFeatureSpecification", name: "Wall mirrors" },
    { "@type": "LocationFeatureSpecification", name: "LED lighting" },
    { "@type": "LocationFeatureSpecification", name: "Private shower" },
  ],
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
        title="Dance Studio Rental in Helsinki — 84 m² Studio | Tango Club Helsinki"
        description="Rent our 84 m² dance studio in Helsinki (Kuortaneenkatu 13). Wooden floor, mirrors, LED lighting and shower. Ideal for dance classes, rehearsals, workshops and filming. From €10/hour."
        path="/rent"
        jsonLd={rentJsonLd}
      />
      <Header />

      <section className="relative h-[60vh] min-h-[520px] overflow-hidden w-full">
        <img
          src="/classes/g26.jpg"
          alt="Dance studio rental Helsinki — 84 m² studio at Kuortaneenkatu 13"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative h-full max-w-7xl mx-auto px-8 flex items-end pb-24">
          <div className="max-w-2xl text-white">
            <p className="uppercase tracking-[0.4em] text-xs font-light mb-5 text-gray-200">
              HELSINKI DANCE STUDIO
            </p>

            <h1 className="text-6xl md:text-9xl font-semibold tracking-tight leading-none">
              Dance Studio
              <br />
              Rental in Helsinki
            </h1>

            <p className="text-lg md:text-xl text-gray-200 leading-8 max-w-xl">
              An 84 m² studio available for dance classes, rehearsals,
              workshops, private training, content creation and events.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}

      <Section className="py-20">
        {/* Navigation */}

        <div className="border-y border-border py-8 mb-20">
          <div className="flex flex-wrap justify-center gap-12">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`uppercase tracking-[0.25em] text-lg transition duration-300 pb-3 border-b-2 ${
                  activeTab === tab
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Pricing */}
          {activeTab === "Pricing" && (
            <div className="animate-fade">
              <h2 className="text-5xl font-light mb-14 text-foreground">
                Pricing
              </h2>

              <div className="border border-border rounded-2xl overflow-hidden">
                <div className="flex justify-between items-center px-10 py-8 border-b border-border text-xl">
                  <span className="text-foreground">Commercial Use</span>
                  <span className="font-semibold text-2xl text-foreground">
                    €20 / hour
                  </span>
                </div>

                <div className="flex justify-between items-center px-10 py-8 text-xl">
                  <span className="text-foreground">
                    Individual Training (Before 18:00)
                  </span>
                  <span className="font-semibold text-2xl text-foreground">
                    €10 / hour
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Reservations */}
          {activeTab === "Reservations" && (
            <div className="animate-fade">
              <h2 className="text-5xl font-light mb-14 text-foreground">
                Reservations
              </h2>

              <p className="text-xl leading-10 text-muted-foreground">
                Reservations are made directly through our online booking
                system. Choose your preferred date and time, complete your
                booking and you will receive an instant confirmation.
              </p>

              <p className="text-xl leading-10 text-muted-foreground mt-8">
                If you need the studio for a workshop, filming session or a
                long-term rental, feel free to contact us and we'll prepare a
                personalized offer.
              </p>

              <BookingModal
                service={BOOKING_SERVICES.studio}
                trigger={
                  <button className="w-full sm:w-auto mt-5 inline-flex justify-center items-center text-[1.5rem] font-medium px-6 h-[48px] rounded-full border border-border text-foreground hover:bg-foreground hover:text-background transition-colors">
                    Rent Studio
                  </button>
                }
              />
            </div>
          )}

          {/* Equipment */}
          {activeTab === "Equipment" && (
            <div className="animate-fade">
              <h2 className="text-5xl font-light mb-14 text-foreground">
                Equipment
              </h2>

              <p className="text-xl leading-10 text-muted-foreground">
                The studio offers a professional wooden dance floor that is
                gentle on your joints and suitable for all dance styles. Indoor
                sneakers, heels and hard-soled shoes are welcome provided the
                soles are clean.
              </p>

              <ul className="list-disc pl-8 mt-10 space-y-5 text-xl leading-9 text-muted-foreground">
                <li>84 m² open dance studio</li>
                <li>9 programmable LED lights with multiple colors</li>
                <li>Large wall mirrors</li>
                <li>Comfortable lounge area</li>
                <li>Coffee machine, microwave oven, and refrigerator</li>
                <li>Private shower</li>
                <li>Good ventilation</li>
                <li>Small gym equipment for warm-up</li>
              </ul>
            </div>
          )}

          {/* General */}
          {activeTab === "General Info" && (
            <div className="animate-fade">
              <h2 className="text-5xl font-light mb-14 text-foreground">
                General Information
              </h2>

              <p className="text-xl leading-10 text-muted-foreground">
                Our studio is designed for dance rehearsals, yoga, fitness,
                workshops, photography, filming, auditions and private events.
              </p>

              <p className="text-xl leading-10 text-muted-foreground mt-8">
                We kindly ask all guests to leave the studio in the same
                condition they found it and to use only clean indoor shoes.
              </p>

              <p className="text-xl leading-10 text-muted-foreground mt-8">
                The modern lighting system allows you to create different moods,
                making the space ideal for both training sessions and content
                creation.
              </p>
            </div>
          )}

          {/* Photos */}
          {activeTab === "Photos" && (
            <div className="animate-fade">
              <h2 className="text-5xl font-light mb-14 text-foreground">
                Studio Gallery
              </h2>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                {photos.map((photo, index) => (
                  <img
                    key={index}
                    src={photo}
                    alt=""
                    className="rounded-2xl object-cover h-full w-full hover:scale-105 transition duration-300"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Location */}
          {activeTab === "Location" && (
            <div className="animate-fade">
              <h2 className="text-5xl font-light mb-10 text-foreground">
                Location
              </h2>

              <div className="overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="Studio Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.057422790824!2d24.93877067645453!3d60.196332575045695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x469209857001c24d%3A0x1550b52abe2ef8b1!2sKuortaneenkatu%2013%2C%2000520%20Helsinki!5e0!3m2!1sen!2sfi!4v1782822947500!5m2!1sen!2sfi"
                  className="w-full h-[320px] md:h-[450px] lg:h-[550px]"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              <div className="grid md:grid-cols-2 gap-10 mt-10">
                <div>
                  <h3 className="text-2xl font-medium mb-4 text-foreground">
                    Studio Address
                  </h3>

                  <p className="text-lg leading-8 text-muted-foreground">
                    Kuortaneenkatu 13
                    <br />
                    2nd Floor
                    <br />
                    00520 Helsinki, Finland
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-medium mb-4 text-foreground">
                    Getting Here
                  </h3>

                  <ul className="space-y-3 text-lg leading-8 text-muted-foreground">
                    <li>• 10–15 minute walk from Pasila Station.</li>
                    <li>• 15–20 minutes by tram from Helsinki city centre.</li>
                    <li>• Several tram and bus lines nearby.</li>
                    <li>• Easy access by public transport.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </Section>
      <Footer />
    </>
  );
}

export default RentStudio;
