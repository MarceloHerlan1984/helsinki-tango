import AppearOnScroll from "@/components/AppearOnScroll";
import BookingButton from "@/components/BookingButton";
import FooterFI from "@/pages/FI/FooterFI";
import HeaderFI from "@/pages/FI/HeaderFI";
import Section from "@/components/Section";
import { BOOKING_SERVICES } from "@/config/booking";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { weddingFaq } from "@/data/weddingFI";
import SEO from "@/components/SEO";
import Img from "@/components/Img";

function Haatanssi() {
  return (
    <>
      <SEO
        title="Häätanssitunnit Helsingissä | Ensimmäisen tanssin koreografia"
        description="Häätanssitunnit Helsingissä hääpareille. Opetelkaa ensimmäinen tanssinne omalla koreografialla. Ei vaadi aiempaa kokemusta. Varatkaa yksityistunti."
        path="/fi/haatanssi"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://www.tangoclubhelsinki.com/fi/haatanssi#service",

            name: "Häätanssitunnit Helsingissä",

            serviceType: "Häätanssitunnit",

            description:
              "Häätanssin yksityistunnit Helsingissä hääpareille, jotka valmistautuvat ensimmäiseen tanssiinsa. Koreografia tehdään juuri teille, mihin tahansa kappaleeseen ja tanssityyliin. Ei vaadi aiempaa tanssikokemusta.",

            url: "https://www.tangoclubhelsinki.com/fi/haatanssi",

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
              url: "https://www.tangoclubhelsinki.com/fi/haatanssi",
            },

            image: "https://www.tangoclubhelsinki.com/og-image.jpg",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "@id": "https://www.tangoclubhelsinki.com/fi/haatanssi#breadcrumb",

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
                name: "Häätanssitunnit",
                item: "https://www.tangoclubhelsinki.com/fi/haatanssi",
              },
            ],
          },
        ]}
      />
      <HeaderFI />
      <Section className="pt-24 md:pt-32">
        <div className="max-w-6xl">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground">
              Ensimmäinen tanssi
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="mt-6 max-w-5xl text-[5rem] md:text-[8rem] lg:text-[10rem] font-semibold leading-[0.95] tracking-[-0.04em]">
              Häätanssin
              <br />
              yksityistunnit
              <br />
              Helsingissä
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="mt-12 max-w-3xl text-[2rem] leading-[1.8] text-muted-foreground">
              Ensimmäinen tanssi on hääpäivän kauneimpia hetkiä. Autamme teitä
              tekemään tanssin, joka on tyylikäs, luonteva ja juuri teidän
              näköisenne – kun musiikki alkaa, voitte vain nauttia toisistanne.
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="mt-12">
              <BookingButton
                service={BOOKING_SERVICES.wedding}
                title="Varatkaa häätanssin ensimmäinen tunti"
                description="Kertokaa hääpäivästänne ja musiikkitoiveistanne, niin suunnittelemme teille sopivan kokonaisuuden."
              >
                Varatkaa ensimmäinen tunti
              </BookingButton>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="pt-8">
        <AppearOnScroll>
          <Img
            src="/wedding/w1.jpg"
            alt="Hääpari tanssii ensimmäistä tanssiaan"
            className="w-full rounded-[var(--radius)] object-cover"
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section className="py-24 md:py-32">
        <div className="grid gap-20 lg:grid-cols-[1fr_1fr] lg:items-start">
          <AppearOnScroll>
            <>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Teidän tarinanne
              </p>

              <h2 className="text-[4rem] md:text-[6rem] lg:text-[7rem] font-semibold leading-[0.95] tracking-[-0.03em]">
                Jokainen
                <br />
                rakkaustarina
                <br />
                on erilainen.
              </h2>
            </>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div className="max-w-xl">
              <p className="text-[2.2rem] leading-[1.6]">
                Häätanssin kuuluu olla yhtä ainutlaatuinen kuin pari, joka sen
                tanssii.
              </p>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Emme opeta samaa koreografiaa kaikille pareille. Teemme teille
                oman tanssin, joka sopii teidän persooniinne, lempimusiikkiinne
                ja siihen tunnelmaan, jonka haluatte hääpäivällenne.
              </p>

              <p className="mt-6 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Olittepa sitten kokeneita tanssijoita tai täysin vasta-alkajia,
                ohjaamme teitä askel askeleelta. Olo on rento ja varma
                ensimmäisestä tunnista ensimmäiseen tanssiin asti.
              </p>

              <div className="mt-12 space-y-4 text-[1.7rem]">
                <div>✓ Oma koreografia</div>
                <div>✓ Ei vaadi aiempaa tanssikokemusta</div>
                <div>✓ Teidän oma musiikkinne</div>
                <div>✓ Yksityistunnit omaan tahtiin</div>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="py-24 md:py-32">
        <AppearOnScroll>
          <>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Teitä varten
            </p>

            <h2 className="max-w-5xl text-[4rem] md:text-[6rem] lg:text-[7rem] font-semibold leading-[0.95] tracking-[-0.03em]">
              Ei aiempaa
              <br />
              tanssikokemusta?
              <br />
              Ei haittaa.
            </h2>
          </>
        </AppearOnScroll>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <AppearOnScroll delay={0}>
            <div className="rounded-[var(--radius)] border p-10 h-full">
              <h3 className="text-[2.2rem] font-medium">Vasta-alkajille</h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Useimmat parit eivät ole käyneet tanssitunnilla aiemmin.
                Ohjaamme teitä askel askeleelta rennossa tunnelmassa.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <>
              <div className="rounded-[var(--radius)] border p-10 h-full">
                <h3 className="text-[2.2rem] font-medium">
                  Teidän oma kappaleenne
                </h3>

                <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                  Olipa kyseessä romanttinen klassikko tai jokin aivan oma,
                  teemme koreografian, joka sopii juuri siihen kappaleeseen.
                </p>
              </div>
            </>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="rounded-[var(--radius)] border p-10 h-full">
              <h3 className="text-[2.2rem] font-medium">Omaan tahtiin</h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tunnit sovitaan teidän aikataulunne mukaan, joten häävalmistelut
                pysyvät helppoina.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="rounded-[var(--radius)] border p-10 h-full">
              <h3 className="text-[2.2rem] font-medium">Varma olo</h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tavoitteena ei ole täydellisyys vaan se, että olo on rento ja
                varma, kun ensimmäinen tanssi alkaa.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="py-24 md:py-32">
        <AppearOnScroll>
          <>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Näin se etenee
            </p>

            <h2 className="text-[4rem] md:text-[6rem] lg:text-[8rem] font-semibold leading-[0.95] tracking-[-0.03em]">
              Kolme
              <br />
              askelta
            </h2>

            <p className="mt-8 max-w-3xl text-[1.8rem] leading-[1.8] text-muted-foreground">
              Häätanssiin valmistautumisen kuuluu olla mukavaa, ei stressaavaa.
              Ohjaamme teitä ensimmäisestä tunnista hääpäivään asti.
            </p>
          </>
        </AppearOnScroll>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          <AppearOnScroll delay={0}>
            <div className="h-full rounded-[var(--radius)] border p-10">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground">
                01
              </p>

              <h3 className="mt-6 text-[2.6rem] font-medium">
                Tapaaminen ja suunnittelu
              </h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tutustumme teihin parina, käymme läpi häidenne suunnitelmat,
                valitsemme musiikin ja luomme yhdessä idean ensimmäisestä
                tanssista.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <div className="h-full rounded-[var(--radius)] border p-10">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground">
                02
              </p>

              <h3 className="mt-6 text-[2.6rem] font-medium">
                Tanssin opettelu
              </h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Teemme koreografian juuri teille ja opetamme sen askel
                askeleelta yksityistunneilla, jotka sovitetaan kokemukseenne ja
                aikatauluunne.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="h-full rounded-[var(--radius)] border p-10">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground">
                03
              </p>

              <h3 className="mt-6 text-[2.6rem] font-medium">
                Hetkestä nauttiminen
              </h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Kun hääpäivä koittaa, voitte rentoutua, nauttia musiikista ja
                tanssia ensimmäisen tanssinne varmoin mielin.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="py-24 md:py-32">
        <div className="mb-20">
          <AppearOnScroll>
            <>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Rakkaus liikkeessä
              </p>

              <h2 className="text-[4rem] md:text-[6rem] lg:text-[7rem] font-semibold leading-[0.95] tracking-[-0.03em]">
                Jokaisella kuvalla
                <br />
                on tarina.
              </h2>

              <p className="mt-8 max-w-3xl text-[1.8rem] leading-[1.8] text-muted-foreground">
                Jokaiset häät ovat omanlaisensa. Jokaisesta ensimmäisestä
                tanssista jää muisto, joka kestää.
              </p>
            </>
          </AppearOnScroll>
        </div>

        <div className="grid grid-cols-12 gap-5">
          <AppearOnScroll className="col-span-12">
            <Img
              loading="lazy"
              src="/wedding/wed8.jpeg"
              alt="Hääpari ensimmäisessä tanssissaan"
              className="w-full aspect-[16/9] rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={100} className="col-span-12 md:col-span-6">
            <Img
              loading="lazy"
              src="/wedding/wed3.jpg"
              alt="Hääpari tanssii yhdessä"
              className="w-full aspect-[4/5] rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={200} className="col-span-12 md:col-span-6">
            <Img
              loading="lazy"
              src="/wedding/wed4.jpg"
              alt="Romanttinen ensimmäinen tanssi"
              className="w-full aspect-[4/5] rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={300} className="col-span-12 md:col-span-4">
            <Img
              loading="lazy"
              src="/wedding/wed5.jpg"
              alt="Ote häätanssissa"
              className="w-full aspect-square rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={400} className="col-span-12 md:col-span-4">
            <Img
              loading="lazy"
              src="/wedding/wed6.jpeg"
              alt="Morsian hymyilee ensimmäisen tanssin aikana"
              className="w-full aspect-square rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={500} className="col-span-12 md:col-span-4">
            <Img
              loading="lazy"
              src="/wedding/wed7.jpeg"
              alt="Tyylikäs häätanssi"
              className="w-full aspect-square rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>
        </div>
      </Section>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <Section>
          <div className="text-center w-full max-w-[80rem] mx-auto">
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
              Kysyttävää häätanssista?
            </h2>

            <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
              Täältä löydätte vastaukset yleisimpiin kysymyksiin
              häätanssitunneista, koreografiasta, tuntimääristä, kappaleen
              valinnasta ja siitä, miten valmistaudumme yhdessä hääpäivään.
            </p>
          </div>
        </Section>

        {/* FAQ Accordion */}
        <Section>
          <div className="max-w-[80rem] w-full mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {weddingFaq.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-border"
                >
                  <AccordionTrigger className="text-[1.8rem] font-medium text-left hover:no-underline py-8 w-full">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[1.8rem] leading-[1.9] text-muted-foreground pb-8 w-full">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>

        {/* Still Have Questions */}
        <Section>
          <div className="text-center max-w-[70rem] mx-auto border-t border-border pt-[4rem]">
            <h3 className="text-[3.2rem] font-semibold leading-[1.2] mb-8">
              Jäikö jotain kysyttävää?
            </h3>
            <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
              Autamme mielellämme. Lähettäkää viesti sähköpostilla tai ottakaa
              yhteyttä Instagramissa, Facebookissa tai TikTokissa. Vastaamme
              mahdollisimman pian.
            </p>

            <div className="mt-12">
              <BookingButton
                service={BOOKING_SERVICES.wedding}
                title="Varatkaa häätanssin ensimmäinen tunti"
                description="Kertokaa hääpäivästänne ja musiikkitoiveistanne, niin suunnittelemme teille sopivan kokonaisuuden."
              >
                Varatkaa ensimmäinen tunti
              </BookingButton>
            </div>
          </div>
        </Section>
      </div>

      <FooterFI />
    </>
  );
}

export default Haatanssi;
