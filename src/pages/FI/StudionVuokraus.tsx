import HeaderFI from "@/pages/FI/HeaderFI";
import BookingModal from "@/components/BookingModal";
import { BOOKING_SERVICES } from "@/config/booking";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import GoogleCalendarEmbed from "@/components/GoogleCalendarEmbed";
import { GOOGLE_CALENDARS } from "@/config/calendars";
import StickyFeatureShowcase from "@/components/StickyFeatureShowcase";
import { studioFeatures } from "@/data/rentStudioFI";
import { rentalHourlyRates } from "@/data/rentStudio";
import StudioGallery from "@/components/StudioGallery";
import { studioGallery } from "@/data/rentStudioFI";
import { faqs } from "@/data/rentStudioFI";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import FooterFI from "./FooterFI";
import Img from "@/components/Img";

const rentFiJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Tanssistudion vuokraus Helsingissä — Tango Club Helsinki",
  description:
    "Valoisa ja hyvin varusteltu 84 m² tanssistudio Helsingissä. Studiossa on ammattitason puulattia, suuret peilit, ohjelmoitava LED-valaistus ja viihtyisä tunnelma. Sopii tanssitunneille, harjoitteluun, joogaan, workshopeihin, kuvauksiin, videotuotantoihin ja yksityistilaisuuksiin.",
  url: "https://www.tangoclubhelsinki.com/fi/studion-vuokraus",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kuortaneenkatu 13, 2nd Floor",
    postalCode: "00520",
    addressLocality: "Helsinki",
    addressCountry: "FI",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 60.1963,
    longitude: 24.9388,
  },
  priceRange: `${rentalHourlyRates.individual}–${rentalHourlyRates.group} € / tunti arkisin; viikonloput ja tapahtumat hinnoitellaan tapauskohtaisesti`,
  areaServed: "Helsinki",
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Puulattia",
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Suuret peilit",
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Ohjelmoitava LED-valaistus",
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Yksityinen suihku",
    },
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

function StudionVuokraus() {
  return (
    <>
      <SEO
        title={`Tanssisali vuokralle Helsinki, Pasila – alk. ${rentalHourlyRates.individual} €/h`}
        description={`Vuokraa 84 m² tanssisali Pasilassa: puulattia, peilit ja LED-valot. Arkisin alk. ${rentalHourlyRates.individual} €/h. Tunnit, harjoitukset, kuvaukset. Pyydä varaus!`}
        path="/fi/studion-vuokraus"
        jsonLd={[rentFiJsonLd, faqPageJsonLd]}
      />
      <HeaderFI />
      <Section className="relative h-[70vh] min-h-[520px] md:h-[75vh] md:min-h-[650px] overflow-hidden w-full">
        <Img
          src="/heroRent.jpg"
          alt="84 m² tanssistudio vuokralle Helsingissä"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          sizes="100vw"
        />

        {/* Dark gradient for better readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-8 flex items-center">
          <div className="max-w-2xl text-white pt-10 md:pt-16">
            <h1 className="font-semibold tracking-tight leading-[0.9] text-[6.15rem] max-w-[300px] md:max-w-none">
              Tanssisali ja
              <br />
              tanssistudio
              <br />
              vuokralle Helsingissä
            </h1>

            <p className="mt-5 md:mt-6 text-[2.05rem] sm:text-[3.15rem] md:text-[1.7rem] text-white/90 leading-[1.1] md:leading-[1.6] max-w-[320px] md:max-w-xl">
              Etsitkö tanssisalia tai tanssistudiota Helsingistä? Vuokraa valoisa 84 m² studio,
              jossa on ammattitason puulattia, suuret peilit ja ohjelmoitava
              LED-valaistus. Sopii tanssitunneille, workshopeihin,
              harjoitteluun, joogaan, pilatekseen ja yksityistilaisuuksiin.
            </p>

            <div className="mt-6 md:mt-7">
              <BookingModal
                service={BOOKING_SERVICES.studio}
                trigger={
                  <button className="inline-flex items-center justify-center px-7 py-3 md:px-8 md:py-4 rounded-full bg-white text-black text-[1.5rem] md:text-[1.5rem] font-medium hover:bg-white/90 transition-colors">
                    Vuokraa studio
                  </button>
                }
              />
            </div>
          </div>
        </div>
      </Section>
      {/* Tila */}
      <Section>
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              TILA
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[7rem] leading-[1.05] tracking-tight">
              Monipuolinen tanssisali
              <br />
              tanssiin ja liikkeeseen.
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
              Tila sopii tanssitunneille, harjoitteluun, workshopeihin ja
              luovaan työskentelyyn. Valoisa ja ammattimainen tanssistudio
              tarjoaa viihtyisät puitteet erilaisiin liikunta- ja
              tanssitoimintoihin Helsingissä.
            </p>
          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            <div>
              <h3 className="text-[2.4rem] font-medium">Tanssitunnit</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Sopiva tila tanssinopettajille ja ohjaajille säännöllisten
                tanssituntien, kurssien ja pienryhmien järjestämiseen.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">Harjoittelu</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tilava ympäristö omaan harjoitteluun, koreografioiden
                työstämiseen ja ryhmäharjoituksiin.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">Workshopit</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Studio sopii workshopeihin, intensiivikursseille,
                masterclasseihin ja muihin tanssiin ja liikkeeseen liittyviin
                tapahtumiin.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">Jooga & liike</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Rauhallinen ja avoin tila joogaan, pilatekseen ja muihin kehon
                liikkuvuutta ja hyvinvointia tukeviin harjoituksiin.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">
                Valokuvaus & kuvaukset
              </h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Avoin lattiatila, suuret peilit ja ohjelmoitava valaistus
                sopivat myös valokuvaukseen ja videotuotantoihin.
              </p>
            </div>

            <div>
              <h3 className="text-[2.4rem] font-medium">Yksityistilaisuudet</h3>
              <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Monipuolinen tila yksityisiin kokoontumisiin, luoviin
                tilaisuuksiin ja valikoituihin tapahtumiin.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <StickyFeatureShowcase
        eyebrow="STUDIO"
        heading={
          <>
            Kaikki mitä tarvitset
            <br />
            luomiseen.
          </>
        }
        intro="Avara 84 m²:n studio tarjoaa tanssijoille, opettajille ja luovan alan ammattilaisille tilaa ja joustavuutta työskentelyyn."
        features={studioFeatures}
      />
      <section className="py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl mb-20">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              TILA & KAPASITEETTI
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              Kuinka monta henkilöä
              <br />
              studioon mahtuu?
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground">
              84 m²:n studioon mahtuu erikokoisia ryhmiä toiminnan ja
              tarvittavan liikkumatilan mukaan.
            </p>
          </div>

          <div className="border-y border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-6 border-b border-border text-[1.3rem] uppercase tracking-[0.15em] text-muted-foreground">
              <div>Toiminta</div>
              <div>Tila / henkilö</div>
              <div>Arvioitu kapasiteetti</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8 border-b border-border">
              <div className="text-[1.8rem] font-medium">
                Twerk / Commercial / Hip Hop
              </div>

              <div className="text-[1.7rem] text-muted-foreground">
                3.5–4.5 m² / henkilö
              </div>

              <div className="text-[1.8rem] font-medium">16–24 henkilöä</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8 border-b border-border">
              <div className="text-[1.8rem] font-medium">Paritanssi</div>

              <div className="text-[1.7rem] text-muted-foreground">
                7–9 m² / pari
              </div>

              <div className="text-[1.8rem] font-medium">
                8–11 paria
                <span className="block text-[1.5rem] text-muted-foreground mt-1">
                  16–22 henkilöä
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8 border-b border-border">
              <div className="text-[1.8rem] font-medium">
                Latin solo / Show / Lyrical
              </div>

              <div className="text-[1.7rem] text-muted-foreground">
                4–5 m² / henkilö
              </div>

              <div className="text-[1.8rem] font-medium">18–24 henkilöä</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8">
              <div className="text-[1.8rem] font-medium">
                Intensiivinen harjoittelu / HIIT-tanssi
              </div>

              <div className="text-[1.7rem] text-muted-foreground">
                2–2.5 m² / henkilö
              </div>

              <div className="text-[1.8rem] font-medium">15–30 henkilöä</div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-[1.8rem] md:text-[2rem] font-medium">
              Suunnitteletko suurempaa tuntia, workshopia tai tapahtumaa?
            </p>

            <p className="mt-3 text-[1.7rem] text-muted-foreground">
              Ota yhteyttä, niin autamme arvioimaan, sopiiko tila ryhmällesi.
            </p>
          </div>
        </div>
      </section>
      <StudioGallery
        eyebrow="GALLERIA"
        heading={
          <>
            Katso tila
            <br />
            käytännössä.
          </>
        }
        intro="Tila mukautuu monenlaiseen käyttöön aina keskittyneestä harjoittelusta workshopeihin ja yksityistilaisuuksiin. Studio tarjoaa joustavat puitteet tanssiin, liikkumiseen ja luovaan työskentelyyn."
        images={studioGallery}
        galleryLink={{
          label: "Katso lisää kuvia",
          href: "/fi/galleria",
        }}
      />
      <Section>
        <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
          Selkeät,
          <br />
          läpinäkyvät hinnat.
        </h2>

        <p className="my-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground ">
          Joustavaa tanssistudion vuokrausta yksityishenkilöille,
          yksityistunneille, tanssinopettajille ja ryhmille. Arkisin hinnat ovat
          selkeät, ja viikonlopuille sekä yksityistilaisuuksille tarjoamme
          erillisen hinnan.
        </p>

        {/* Hinnoittelu */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Ryhmävuokraus */}
          <div className="border border-border rounded-[var(--radius)] p-8 md:p-10 flex flex-col">
            <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-8">
              RYHMÄVUOKRAUS
            </p>

            <div className="mb-8">
              <span className="font-serif text-[4.5rem] md:text-[5rem] leading-none">
                €{rentalHourlyRates.group}
              </span>

              <span className="text-[1.6rem] text-muted-foreground ml-2">
                / tunti
              </span>
            </div>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Studion vuokraus arkisin tanssitunneille, harjoituksiin, työpajoihin ja muuhun
              ryhmätoimintaan.
            </p>
          </div>

          {/* Yksilö / yksityistunti */}
          <div className="border border-border rounded-[var(--radius)] p-8 md:p-10 flex flex-col">
            <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-8">
              YKSILÖ / YKSITYISTUNTI
            </p>

            <div className="mb-8">
              <span className="font-serif text-[4.5rem] md:text-[5rem] leading-none">
                €{rentalHourlyRates.individual}
              </span>

              <span className="text-[1.6rem] text-muted-foreground ml-2">
                / tunti
              </span>
            </div>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Studion käyttö arkisin yksilöharjoitteluun tai tangon yksityistunneille.
            </p>
          </div>

          {/* Viikonloput / yksityistilaisuudet */}
          <div className="border border-border rounded-[var(--radius)] mb- p-8 md:p-10 flex flex-col">
            <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-8">
              VIIKONLOPUT & TAPAHTUMAT
            </p>

            <div className="mb-8">
              <span className="font-serif text-[3.8rem] md:text-[4.2rem] leading-none">
                Erillinen
              </span>

              <span className="block text-[1.6rem] text-muted-foreground mt-2">
                hinnoittelu
              </span>
            </div>

            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Viikonloppuvaraukset, yksityistilaisuudet ja erityistoiveet
              hinnoitellaan varauksen tyypin ja keston mukaan.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-center text-center">
          <p className="text-[1.8rem] md:text-[2rem] font-medium">
            Etkö tiedä, mikä vaihtoehto sopii sinulle?
          </p>

          <p className="mt-3 text-[1.7rem] leading-[1.7] text-muted-foreground max-w-2xl">
            Kerro meille, mitä tarvitset, niin palaamme asiaan saatavuuden ja
            hinnan kanssa.
          </p>

          <BookingModal
            service={BOOKING_SERVICES.studio}
            trigger={
              <button className="mt-8 inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
                Pyydä varausta
              </button>
            }
          />
        </div>
      </Section>
      <Section className="py-32 md:py-40">
        <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
          Helppo saapua
          <br />
          Helsingissä.
        </h2>

        <p className="my-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
          Pasilassa sijaitseva Tango Club Helsinki on helposti saavutettavissa
          julkisilla liikennevälineillä ja vain lyhyen kävelymatkan päässä
          Pasilan asemalta.
        </p>
        {/* Kartta + sijaintitiedot */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Google Maps */}
          <div className="overflow-hidden rounded-[var(--radius)] border border-border">
            <iframe
              title="Tango Club Helsinki tanssistudion sijainti"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.057422790824!2d24.93877067645453!3d60.196332575045695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8da6bd7faf59d8a7%3A0x94c6c2abdcbafc64!2sTANGO%20CLUB%20HELSINKI!5e0!3m2!1sen!2sfi!4v1785524616742!5m2!1sen!2sfi"
              className="w-full h-[400px] md:h-[500px] lg:h-[600px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          {/* Sijaintitiedot */}
          <div className="flex flex-col justify-center">
            {/* Osoite */}
            <div className="pb-10 border-b border-border">
              <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-5">
                STUDION OSOITE
              </p>

              <h3 className="font-serif text-[3.5rem] md:text-[4rem] leading-tight">
                Kuortaneenkatu 13
              </h3>

              <p className="mt-4 text-[1.8rem] leading-[1.8] text-muted-foreground">
                2. kerros
                <br />
                00520 Helsinki, Finland
              </p>
            </div>

            {/* Saapuminen */}
            <div className="py-10 border-b border-border">
              <p className="uppercase tracking-[0.2em] text-[1.2rem] text-muted-foreground mb-6">
                SAAPUMINEN
              </p>

              <div className="space-y-6">
                <div>
                  <h4 className="text-[1.8rem] font-medium">
                    Pasilan asemalta
                  </h4>

                  <p className="mt-2 text-[1.7rem] leading-[1.7] text-muted-foreground">
                    Noin 10–15 minuutin kävelymatka.
                  </p>
                </div>

                <div>
                  <h4 className="text-[1.8rem] font-medium">
                    Helsingin keskustasta
                  </h4>

                  <p className="mt-2 text-[1.7rem] leading-[1.7] text-muted-foreground">
                    Noin 15–20 minuuttia raitiovaunulla.
                  </p>
                </div>

                <div>
                  <h4 className="text-[1.8rem] font-medium">
                    Julkisilla liikennevälineillä
                  </h4>

                  <p className="mt-2 text-[1.7rem] leading-[1.7] text-muted-foreground">
                    Useat raitiovaunu- ja bussilinjat kulkevat studion läheltä.
                  </p>
                </div>
              </div>
            </div>

            {/* Varaus CTA */}
            <div className="pt-10">
              <BookingModal
                service={BOOKING_SERVICES.studio}
                trigger={
                  <button className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
                    Pyydä varausta
                  </button>
                }
              />
            </div>
          </div>
        </div>
      </Section>
      {/* Miten varaus toimii */}
      {/* Heading */}
      <Section className="py-32 md:py-40">
        <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
          NÄIN VARAAT TILAN
        </p>

        <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
          Varaa tila.
          <br />
          Helposti ja selkeästi.
        </h2>

        <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
          Kerro meille, mitä tarvitset, valitse sinulle sopiva päivä ja aika,
          niin palaamme asiaan saatavuuden ja hinnan kanssa.
        </p>

        {/* Vaiheet */}
        <div className="grid md:grid-cols-3 border-t border-border">
          {/* Vaihe 1 */}
          <div className="py-10 md:pr-10 md:border-r border-border">
            <span className="font-serif text-[3rem] text-muted-foreground">
              01
            </span>

            <h3 className="mt-8 text-[2.8rem] md:text-[3.2rem] font-medium">
              Lähetä pyyntö
            </h3>

            <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
              Täytä varauslomake ja kerro toivomasi päivä, aika ja toiminnan
              tyyppi.
            </p>
          </div>

          {/* Vaihe 2 */}
          <div className="py-10 md:px-10 md:border-r border-border">
            <span className="font-serif text-[3rem] text-muted-foreground">
              02
            </span>

            <h3 className="mt-8 text-[2.8rem] md:text-[3.2rem] font-medium">
              Vahvista varaus
            </h3>

            <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
              Tarkistamme studion saatavuuden ja palaamme sinulle varauksen
              yksityiskohtien ja hinnan kanssa.
            </p>
          </div>

          {/* Vaihe 3 */}
          <div className="py-10 md:pl-10">
            <span className="font-serif text-[3rem] text-muted-foreground">
              03
            </span>

            <h3 className="mt-8 text-[2.8rem] md:text-[3.2rem] font-medium">
              Käytä studiota
            </h3>

            <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
              Kun varauksesi on vahvistettu, voit käyttää tilaa tanssitunnille,
              yksityistunnille, harjoituksiin tai tapahtumaan.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16">
          <BookingModal
            service={BOOKING_SERVICES.studio}
            trigger={
              <button className="flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
                Pyydä varausta
              </button>
            }
          />
        </div>
      </Section>
      {/* Saatavuus */}
      <section
        id="saatavuus"
        className="py-32 md:py-40 border-t border-border scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl mb-16">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              SAATAVUUS
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              Milloin studio
              <br />
              on vapaana?
            </h2>

            <p className="mt-10 text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-3xl">
              Väritetyt lohkot ovat tuntejamme, tapahtumiamme ja olemassa olevia
              varauksia. Tyhjät kohdat ovat vapaita. Löysitkö sopivan ajan?
              Lähetä meille varauspyyntö.
            </p>
          </div>

          <GoogleCalendarEmbed
            calendars={[GOOGLE_CALENDARS.studio, GOOGLE_CALENDARS.events]}
            desktopMode="WEEK"
            language="fi"
            title="Studion saatavuuskalenteri"
          />

          <div className="mt-16">
            <BookingModal
              service={BOOKING_SERVICES.studio}
              trigger={
                <button className="flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity">
                  Pyydä varausta
                </button>
              }
            />
          </div>
        </div>
      </section>
      {/* Vuokrausehdot */}
      <section className="py-32 md:py-40 border-t border-border">
        <div className="max-w-7xl mx-auto px-8">
          {/* Otsikko */}
          <div className="max-w-4xl mb-20">
            <p className="uppercase tracking-[0.35em] text-[1.4rem] text-muted-foreground mb-6">
              VUOKRAUSEHDOT
            </p>

            <h2 className="font-serif text-[4.5rem] md:text-[6.5rem] leading-[1.05] tracking-tight">
              Selkeät säännöt.
              <br />
              Yhteinen tila.
            </h2>
          </div>

          {/* Sisältö */}
          <div className="max-w-5xl border-t border-border">
            {/* Varaaminen */}
            <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 py-10 border-b border-border">
              <h3 className="text-[1.6rem] uppercase tracking-[0.2em] font-medium">
                Varaaminen
              </h3>

              <div className="space-y-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                <p>
                  Vuokrauspyynnöt tehdään verkkosivujemme varauslomakkeen
                  kautta.
                </p>

                <p>
                  Tilan saatavuus vahvistetaan ennen vuokrauksen lopullista
                  vahvistamista.
                </p>

                <p>
                  Jos kyseessä on toistuva varaus, workshop tai pidempiaikainen
                  vuokraus, ota meihin suoraan yhteyttä.
                </p>
              </div>
            </div>

            {/* Peruutukset */}
            <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 py-10 border-b border-border">
              <h3 className="text-[1.6rem] uppercase tracking-[0.2em] font-medium">
                Peruutukset
              </h3>

              <div className="space-y-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                <p>
                  Varauksen voi peruuttaa veloituksetta viimeistään 24 tuntia
                  ennen varattua vuokrausaikaa.
                </p>

                <p>
                  Alle 24 tuntia ennen varausta tehdyt peruutukset, mukaan
                  lukien saman päivän peruutukset, veloitetaan täysimääräisesti.
                </p>
              </div>
            </div>

            {/* Studion säännöt */}
            <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 py-10 border-b border-border">
              <h3 className="text-[1.6rem] uppercase tracking-[0.2em] font-medium">
                Studion säännöt
              </h3>

              <div className="space-y-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                <p>
                  Tanssilattialla saa käyttää ainoastaan puhtaita sisäkenkiä tai
                  sukkia.
                </p>

                <p>
                  Vuokraaja vastaa siitä, että studio jätetään siistiin ja
                  hyvään kuntoon vuokrauksen jälkeen.
                </p>

                <p>
                  Vuokraaja vastaa vuokrauksen aikana aiheuttamistaan
                  vahingoista.
                </p>

                <p>
                  Henkilökohtaisia tavaroita, välineitä tai rekvisiittaa ei saa
                  jättää studioon vuokrauksen jälkeen.
                </p>

                <p>
                  Tupakointi, avotulen käyttö ja suitsukkeiden polttaminen eivät
                  ole sallittuja.
                </p>

                <p>
                  Studiota saa käyttää ainoastaan varatun vuokrausajan
                  puitteissa.
                </p>
              </div>
            </div>

            {/* Käytön jälkeen */}
            <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 py-10 border-b border-border">
              <h3 className="text-[1.6rem] uppercase tracking-[0.2em] font-medium">
                Käytön jälkeen
              </h3>

              <div className="space-y-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                <p>Jätä studio samaan kuntoon kuin se oli sinne tullessasi.</p>

                <p>Vie roskat ja palauta kaikki välineet omille paikoilleen.</p>

                <p>
                  Varmista lähtiessäsi, että valot ja muut laitteet on
                  sammutettu.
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
              Kysymyksiä studion vuokraamisesta?
            </h2>

            <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
              Löydä vastaukset yleisimpiin kysymyksiin Helsingin 84 m²:n
              tanssistudion vuokraamisesta, mukaan lukien hinnat, tilan
              kapasiteetti, varaukset, varusteet, peruutukset ja studion
              käyttöehdot.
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
              Onko sinulla vielä kysyttävää?
            </h3>

            <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
              Etkö ole varma, sopiiko studio käyttötarkoitukseesi, tai
              tarvitsetko erilaisen järjestelyn? Lähetä meille viesti, niin
              autamme mielellämme.
            </p>

            <BookingModal
              service={BOOKING_SERVICES.studio}
              trigger={
                <button className="inline-block px-8 py-3 text-[1.6rem] font-medium bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity">
                  Lähetä varaustiedustelu
                </button>
              }
            />
          </div>
        </Section>
      </div>
      <FooterFI />
    </>
  );
}

export default StudionVuokraus;
