import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import EditorialCard from "@/components/editorial/EditorialCard";
import EditorialLink from "@/components/editorial/EditorialLink";
import BookingButton from "@/components/BookingButton";
import { BOOKING_SERVICES } from "@/config/booking";
import FeaturedBeginnerCourse from "@/components/FeaturedBeginnerCourse";
import BeginnerEvents from "@/components/BeginnerEvents";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";

const alkeistunnitJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Argentiinalaisen tangon alkeistunnit Helsingissä",
  description:
    "Argentiinalaisen tangon alkeistunteja Helsingissä vasta-alkajille. Opi tangon perusteet tutustumistunneilla, alkeiskursseilla, intensiivisissä workshopeissa ja yksityistunneilla.",
  provider: {
    "@type": "Organization",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com/fi",
  },
  areaServed: "Helsinki",
  inLanguage: "fi",
  educationalLevel: "Alkeistaso",
  teaches: [
    "Argentiinalainen tango",
    "Kävely",
    "Yhteys",
    "Ryhti",
    "Lattiataju",
    "Musikaalisuus",
    "Seuratanssi",
  ],
};

function Alkeiskurssit() {
  return (
    <>
      <SEO
        title="Argentiinalainen tango kurssi Helsinki – alkeiskurssit"
        description="Argentiinalaisen tangon alkeiskurssit, tutustumistunnit ja intensiivit Helsingissä. Tulevat päivämäärät ja ilmoittautuminen. Ei paria eikä kokemusta tarvita."
        path="/fi/alkeiskurssit"
        jsonLd={alkeistunnitJsonLd}
      />
      {/* Hero */}
      <HeaderFI />
      <Section className="pt-20 md:pt-28">
        <p className="text-[1.3rem] uppercase tracking-[0.3rem] text-muted-foreground mb-8">
          Argentiinalainen tango · Helsinki
        </p>

        <h1 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.1] tracking-[-0.01em] mb-8">
          Aloita argentiinalaisen tangon matkasi
        </h1>

        <p className="max-w-[75rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Tutustu aloittelijoille sopiviin tunteihimme, tutustumistunteihin ja
          intensiivisiin workshopeihin. Et tarvitse aiempaa kokemusta tai omaa
          paria.
        </p>
      </Section>
      <FeaturedBeginnerCourse locale="fi" />
      <BeginnerEvents />
      <Section>
        <h2 className={sectionTitle}>Alkeiskurssit ja workshopit</h2>

        <div className="grid lg:grid-cols-3 gap-8">
          <EditorialCard>
            <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
              Ensimmäinen askel
            </p>

            <h3 className="text-[2.8rem] font-semibold mb-5">
              Tutustumistunti
            </h3>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
              Rennosti toteutettu johdatus argentiinalaiseen tangoon. Koe
              ensimmäinen ote, opi perusteet ja tutustu siihen, sopiiko tango
              sinulle.
            </p>

            <EditorialLink to="/fi/tapahtumat">Katso tutustumistunnit →</EditorialLink>
          </EditorialCard>

          <EditorialCard>
            <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
              Suosituin
            </p>

            <h3 className="text-[2.8rem] font-semibold mb-5">Alkeiskurssi</h3>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
              Jäsennellyllä kurssilla opit askel askeleelta kävelyä, yhteyttä,
              ryhtiä, musikaalisuutta ja argentiinalaisen tangon perusteita.
            </p>

            <EditorialLink to="/fi/tunnit">Katso alkeiskurssit →</EditorialLink>
          </EditorialCard>

          <EditorialCard>
            <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
              Joka kuukausi
            </p>

            <h3 className="text-[2.8rem] font-semibold mb-5">
              Alkeisintensiivi
            </h3>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
              Vasta-alkajille suunnattuja workshopeja, joissa on enemmän aikaa
              oppimiseen tai nopeampaan kehittymiseen.
            </p>

            <EditorialLink to="/fi/tapahtumat">
              Tulevat intensiivikurssit →
            </EditorialLink>
          </EditorialCard>
        </div>
        <div className="mt-12 w-full text-left">
          <EditorialLink to="/fi/aloittelijat">Uusi tangon parissa? Lue aloittelijan opas</EditorialLink>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Näin ilmoittaudut</h2>

        <div className="max-w-[80rem]">
          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-10">
            Osallistuminen on helppoa. Valitse sinulle parhaiten sopiva tunti
            tai workshop ja seuraa ilmoittautumislinkkiä. Voit tulla yksin tai
            parin kanssa.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.4rem] font-semibold mb-3">
                1. Valitse tunti
              </h3>

              <p className="text-[1.7rem] text-muted-foreground">
                Valitse tutustumistunti, alkeiskurssi tai intensiivinen
                workshop.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-semibold mb-3">
                2. Ilmoittaudu verkossa
              </h3>

              <p className="text-[1.7rem] text-muted-foreground">
                Täytä ilmoittautumislomake ja saat vahvistuksen sähköpostitse.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-semibold mb-3">
                3. Tule ensimmäiselle tangotunnillesi
              </h3>

              <p className="text-[1.7rem] text-muted-foreground">
                Saavu muutamaa minuuttia etuajassa, pue mukavat vaatteet ja
                valmistaudu tanssimaan.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <div className="text-center py-20">
          <h2 className="text-[4rem] md:text-[5rem] font-semibold mb-8">
            Valmis ensimmäiseen tangoaskeleeseesi?
          </h2>

          <p className="text-[1.8rem] text-muted-foreground mb-10">
            Tule Tango Club Helsinkiin ja löydä argentiinalaisen tangon ilo.
          </p>

          <div className="flex justify-center gap-6 flex-wrap">
            <BookingButton
              service={BOOKING_SERVICES.tryOut}
              eventTitle="Try Out Class"
              eventId="try-out-class"
              title="Varaa tutustumistunti"
              description="Et tarvitse paria tai aiempaa kokemusta. Kerro viimeisessä kentässä, mikä päivä sopii sinulle, niin vahvistamme paikkasi."
              trigger={
                <button
                  type="button"
                  className="rounded-full bg-foreground text-background px-10 py-5 text-[1.7rem] transition-all hover:-translate-y-1"
                >
                  Varaa tutustumistunti
                </button>
              }
            />

            <a
              href="/fi/tunnit"
              className="rounded-full border border-border px-10 py-5 text-[1.7rem] transition-all hover:-translate-y-1"
            >
              Katso tunnit
            </a>
          </div>
        </div>
      </Section>
      <FooterFI />
    </>
  );
}

export default Alkeiskurssit;
