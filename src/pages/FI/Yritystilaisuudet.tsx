import AppearOnScroll from "@/components/AppearOnScroll";
import BookingButton from "@/components/BookingButton";
import FooterFI from "@/pages/FI/FooterFI";
import HeaderFI from "@/pages/FI/HeaderFI";
import Section from "@/components/Section";
import { BOOKING_SERVICES } from "@/config/booking";

import SEO from "@/components/SEO";
import { Card } from "@/components/ui/card";
import FAQSection from "@/pages/FAQSection";
import { corporateFaqs } from "@/data/servicesFI";
import Img from "@/components/Img";

function Yritystilaisuudet() {
  return (
    <>
      <SEO
        title="Ohjelmapalvelut yrityksille Helsingissä | Tangoesitykset yritystilaisuuksiin"
        description="Argentiinalaisen tangon esityksiä, osallistavia tuokioita ja workshopeja yritystilaisuuksiin Helsingissä: pikkujoulut, gaalaillalliset, asiakastilaisuudet ja yritysjuhlat."
        path="/fi/yritystilaisuudet"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id":
              "https://www.tangoclubhelsinki.com/fi/yritystilaisuudet#service",

            name: "Ohjelmapalvelut yrityksille Helsingissä",

            serviceType: "Ohjelmapalvelut yrityksille",

            description:
              "Argentiinalaisen tangon ammattiesityksiä, osallistavia tanssituokioita ja tangoworkshopeja yritystilaisuuksiin, pikkujouluihin, gaalaillallisille ja yritysjuhliin Helsingissä.",

            url: "https://www.tangoclubhelsinki.com/fi/yritystilaisuudet",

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
              url: "https://www.tangoclubhelsinki.com/fi/yritystilaisuudet",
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
                name: "Etusivu",
                item: "https://www.tangoclubhelsinki.com/fi",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Ohjelmapalvelut yrityksille",
                item: "https://www.tangoclubhelsinki.com/fi/yritystilaisuudet",
              },
            ],
          },
        ]}
      />
      <HeaderFI />
      <Section>
        <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground">
          Yritystilaisuudet
        </p>
        <h1 className="mt-6 text-[5rem] md:text-[8rem] lg:text-[8rem] font-semibold leading-[0.95] tracking-[-0.04em]">
          Tangoesitykset
          <br />
          yritystilaisuuksiin
          <br />
          Helsingissä
        </h1>
        <p className="my-12 text-[2rem] leading-[1.8] text-muted-foreground">
          Toteutamme argentiinalaisen tangon esityksiä, osallistavia
          tanssituokioita ja räätälöityjä ohjelmakokonaisuuksia
          yritystilaisuuksiin: pikkujouluihin, gaalaillallisille,
          asiakastilaisuuksiin ja yritysjuhliin. Esiinnymme koko Suomessa.
        </p>
        <BookingButton
          service={BOOKING_SERVICES.corporate}
          title="Varatkaa tangoesitys"
          description="Kertokaa tapahtumastanne, niin suosittelemme vieraillenne sopivinta ohjelmapakettia."
        >
          Varatkaa tangoesitys
        </BookingButton>
      </Section>
      <Section className="pt-8">
        <AppearOnScroll>
          <Img
            src="/corporate.jpeg"
            alt="Argentiinalaisen tangon esitys yritystilaisuudessa Helsingissä"
            width={1600}
            height={900}
            loading="eager"
            className="w-full rounded-[var(--radius)] object-cover"
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground mb-6">
                Ohjelmapalvelut yrityksille
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.02em] leading-[1.1]">
                Ohjelmaa, joka jää vieraille mieleen
              </h2>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Argentiinalainen tango on näyttävää ja tunnelmallista
                katsottavaa. Esitys sopii yritysjuhlaan, pikkujouluun,
                asiakastilaisuuteen tai gaalaillalliselle.
              </p>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Sovitamme esityksen aina tilaisuutenne mukaan. Vaihtoehtoina
                ovat klassinen argentiinalaisen tangon esitys, energinen
                neotango-esitys tai osallistava tuokio, jossa vieraat pääsevät
                itse tanssilattialle.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <Img
              loading="lazy"
              src="/classes/g23.jpg"
              alt="Ammattitanssijoiden argentiinalaisen tangon esitys yritystilaisuudessa"
              className="w-full rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="grid md:grid-cols-3 gap-8">
          <AppearOnScroll>
            <Card className="h-full p-10">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Näyttävät esitykset
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Ammattitanssijoiden esittämää argentiinalaista tangoa
                yritystilaisuuksiin.
              </p>
            </Card>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <Card className="h-full p-10">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Osallistava tuokio
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Vieraat pääsevät tanssilattialle kokeilemaan tangoa. Ei vaadi
                aiempaa kokemusta.
              </p>
            </Card>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <Card className="h-full p-10">
              <h3 className="text-[2.4rem] font-semibold mb-6">
                Räätälöity tilaisuuteenne
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Sovitamme esityksen tilan, aikataulun, yleisön ja tilaisuuden
                tunnelman mukaan.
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
                Sopii kaikenlaisiin yritystilaisuuksiin
              </h2>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Esitykset ja osallistavat tuokiot sopivat monenlaisiin
                tilaisuuksiin.
              </p>
            </>
          </AppearOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <Card className="p-8 text-center">Pikkujoulut</Card>

            <Card className="p-8 text-center">Yritysjuhlat</Card>

            <Card className="p-8 text-center">Asiakastilaisuudet</Card>

            <Card className="p-8 text-center">Gaalaillalliset</Card>

            <Card className="p-8 text-center">Palkintogaalat</Card>

            <Card className="p-8 text-center">Konferenssit</Card>

            <Card className="p-8 text-center">Verkostoitumistilaisuudet</Card>

            <Card className="p-8 text-center">Tuotelanseeraukset</Card>
          </div>
        </div>
      </Section>
      <Section>
        <div className="max-w-7xl mx-auto">
          <AppearOnScroll>
            <div className="text-center max-w-4xl mx-auto">
              <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground">
                Palvelut
              </p>

              <h2 className="mt-6 text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.02em] leading-[1.1]">
                Valitkaa sopiva kokonaisuus
              </h2>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Lavaesityksistä osallistaviin workshopeihin – jokainen
                kokonaisuus sovitetaan tilaisuuden, yleisön ja tilan mukaan.
              </p>
            </div>
          </AppearOnScroll>

          <div className="grid lg:grid-cols-3 gap-10 mt-20">
            <AppearOnScroll>
              <Card className="p-10 h-full">
                <h3 className="text-[2.6rem] font-semibold mb-6">
                  Argentiinalaisen tangon esitys
                </h3>

                <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                  Ammattitanssijoiden koreografioitu esitys. Sopii
                  gaalaillallisille, yritysjuhliin ja asiakastilaisuuksiin.
                </p>
              </Card>
            </AppearOnScroll>

            <AppearOnScroll delay={100}>
              <Card className="p-10 h-full">
                <h3 className="text-[2.6rem] font-semibold mb-6">
                  Osallistava tangotuokio
                </h3>

                <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                  Esityksen jälkeen vieraat opettelevat muutaman yksinkertaisen
                  tangoaskeleen rennossa tunnelmassa. Ei vaadi aiempaa
                  tanssikokemusta.
                </p>
              </Card>
            </AppearOnScroll>

            <AppearOnScroll delay={200}>
              <Card className="p-10 h-full">
                <h3 className="text-[2.6rem] font-semibold mb-6">
                  Tiiminrakennusworkshop
                </h3>

                <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                  Yhteinen workshop, jossa harjoitellaan argentiinalaisen tangon
                  perusteita. Samalla harjoitellaan sanatonta viestintää ja
                  yhteistyötä.
                </p>
              </Card>
            </AppearOnScroll>
          </div>
        </div>
      </Section>
      <FAQSection
        title="Kysyttävää yritystilaisuuksista?"
        description="Vastauksia yleisimpiin kysymyksiin esityksistä, osallistavista tuokioista ja varaamisesta."
        faqs={corporateFaqs}
        bookingService={BOOKING_SERVICES.corporate}
        buttonText="Pyytäkää tarjous"
        ctaTitle="Jäikö jokin kysymys?"
        ctaDescription="Kerromme mielellämme lisää. Lähettäkää viesti, niin vastaamme mahdollisimman pian."
      />
      <FooterFI />
    </>
  );
}

export default Yritystilaisuudet;
