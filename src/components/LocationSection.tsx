import React from "react";
import { BOOKING_SERVICES } from "@/config/booking";
import BookingModal from "./BookingModal";

type LocationSectionProps = {
  eyebrow?: string;
  heading?: React.ReactNode;
  description?: string;
  address?: React.ReactNode;
  gettingHere?: React.ReactNode;
  mapEmbedUrl: string;
  cta?: React.ReactNode;
};

function LocationSection() {
  return (
    <>
      <section className="py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-8">
          {/* Heading */}
          <div className="max-w-3xl mb-20">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              LOCATION
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              Easy to reach
              <br />
              from Helsinki.
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
              Located in Pasila, Tango Club Helsinki is easily accessible by
              public transport and just a short walk from Pasila Station.
            </p>
          </div>

          {/* Map + information */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Google Maps */}
            <div className="overflow-hidden rounded-[var(--radius)] border border-border">
              <iframe
                title="Tango Club Helsinki location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.057422790824!2d24.93877067645453!3d60.196332575045695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8da6bd7faf59d8a7%3A0x94c6c2abdcbafc64!2sTANGO%20CLUB%20HELSINKI!5e0!3m2!1sen!2sfi!4v1785524616742!5m2!1sen!2sfi"
                className="w-full h-[400px] md:h-[500px] lg:h-[600px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            {/* Location information */}
            <div className="flex flex-col justify-center">
              {/* Address */}
              <div className="pb-10 border-b border-border">
                <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-5">
                  STUDIO ADDRESS
                </p>

                <h3 className="font-serif text-[3.5rem] md:text-[4rem] leading-tight">
                  Kuortaneenkatu 13B
                </h3>

                <p className="mt-4 text-[1.8rem] leading-[1.8] text-muted-foreground">
                  2nd Floor
                  <br />
                  00520 Helsinki, Finland
                </p>
              </div>

              {/* Getting here */}
              <div className="py-10 border-b border-border">
                <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-6">
                  GETTING HERE
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-[1.8rem] font-medium">
                      From Pasila Station
                    </h4>

                    <p className="mt-2 text-[1.7rem] leading-[1.7] text-muted-foreground">
                      Around 10–15 minutes on foot.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[1.8rem] font-medium">
                      From Helsinki city centre
                    </h4>

                    <p className="mt-2 text-[1.7rem] leading-[1.7] text-muted-foreground">
                      Around 15–20 minutes by tram.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[1.8rem] font-medium">
                      Public transport
                    </h4>

                    <p className="mt-2 text-[1.7rem] leading-[1.7] text-muted-foreground">
                      Several tram and bus lines operate nearby.
                    </p>
                  </div>
                </div>
              </div>

              {/* Booking CTA */}
              <div className="pt-10">
                <BookingModal
                  service={BOOKING_SERVICES.studio}
                  trigger={
                    <button className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
                      Request a Booking
                    </button>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LocationSection;
