import { Link } from "react-router-dom";
import FooterFI from "@/pages/FI/FooterFI";
import HeaderFI from "@/pages/FI/HeaderFI";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import GoogleCalendarEmbed from "@/components/GoogleCalendarEmbed";
import { GOOGLE_CALENDARS } from "@/config/calendars";

const Kalenteri = () => {
  return (
    <>
      <SEO
        title="Tangokalenteri Helsinki | Tango Club Helsinki"
        description="Kaikki Tango Club Helsingin tunnit, kurssit, työpajat, milongat ja festivaalit yhdessä kuukausikalenterissa. Katso, mitä studiollamme Pasilassa tapahtuu."
        path="/fi/kalenteri"
      />
      <HeaderFI />

      <main>
        <Section className="py-20 lg:py-32">
          <div className="w-full max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 text-[1.4rem] uppercase tracking-[0.35em] text-muted-foreground">
                Ohjelma
              </p>
              <h1 className="mb-10 font-serif text-[4.5rem] leading-[1.05] tracking-tight md:text-[6.5rem]">
                Kalenteri
              </h1>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Viikoittaiset tunnit, kurssit, työpajat, milongat ja festivaalit
                Tango Club Helsingissä. Klikkaa tapahtumaa nähdäksesi lisätiedot.
              </p>
              <p className="mt-5 text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Haluatko mukaan?{" "}
                <Link
                  to="/fi/ilmoittautuminen"
                  className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                  Ilmoittaudu tästä
                </Link>{" "}
                tai{" "}
                <Link
                  to="/fi/tapahtumat"
                  className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                  katso kaikki tapahtumat
                </Link>
                .
              </p>
            </div>

            <div className="mt-12">
              <GoogleCalendarEmbed
                calendars={[GOOGLE_CALENDARS.events]}
                desktopMode="MONTH"
                language="fi"
                title="Tango Club Helsingin tapahtumakalenteri"
              />
            </div>
          </div>
        </Section>
      </main>

      <FooterFI />
    </>
  );
};

export default Kalenteri;
