import Section from "@/components/Section";
import BookingButton from "@/components/BookingButton";
import { BOOKING_SERVICES } from "@/config/booking";
import Img from "@/components/Img";

/**
 * Versión finlandesa de @/components/CTA.
 * Mismo marcado y mismas clases: sólo cambian los textos y el destino del botón.
 */
function CTAFI() {
  return (
    <Section className="py-24">
      <div className="relative overflow-hidden rounded-[var(--radius)]">
        {/* Background Image */}
        <Img
          loading="lazy"
          src="/classes/g9.jpg"
          alt="Argentiinalaisen tangon tunti Tango Club Helsinki -studiolla"
          className="absolute inset-0 h-full w-full object-cover"
          sizes="100vw"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Content */}
        <div className="relative z-10 flex min-h-[70rem] flex-col items-center justify-center px-8 text-center text-white">
          <p className="uppercase tracking-[0.35rem] text-[1.4rem] text-white/70">
            Valmis aloittamaan?
          </p>

          <h2 className="mt-8 font-serif text-[5.6rem] md:text-[8rem] leading-[1.05] tracking-tight">
            Tangomatkasi
            <br />
            alkaa tänään.
          </h2>

          <p className="mt-10 max-w-[70rem] text-[2rem] leading-[1.9] text-white/80">
            Tule mukaan Tango Club Helsinki -yhteisöön ja tutustu
            argentiinalaiseen tangoon viikoittaisilla tunneilla,
            yksityistunneilla ja workshopeissa. Ilmapiiri on lämmin ja välitön.
          </p>

          <div className="mt-16 flex flex-col sm:flex-row gap-5">
            <BookingButton
              service={BOOKING_SERVICES.tryOut}
              trigger={
                <button
                  type="button"
                  className="inline-flex items-center justify-center text-[1.6rem] font-medium px-10 h-[56px] rounded-full bg-background text-foreground hover:opacity-90 transition-opacity"
                >
                  Varaa ensimmäinen tunti
                </button>
              }
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default CTAFI;
