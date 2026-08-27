import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

import BookingButton from "@/components/BookingButton";
import { Link } from "react-router-dom";
import { BOOKING_SERVICES } from "@/config/booking";
import FAQSection from "../FAQSection";
import { tangoBarreFaqs } from "@/data/beginnerFI";
import Img from "@/components/Img";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.tangoclubhelsinki.com/tango-barre-helsinki#service",

    name: "Tango Barre -tunnit Helsingissä",

    serviceType: "Tango Barre Classes",

    description:
      "Viikoittaiset Tango Barre -tunnit Helsingissä yhdistävät argentiinalaisen tangon tekniikan, baletista inspiroituneen liikkeen, ryhdin, tasapainon, eleganssin ja kehotietoisuuden. Sopii sekä aloittelijoille että kokeneille tanssijoille.",

    url: "https://www.tangoclubhelsinki.com/tango-barre-helsinki",

    provider: {
      "@type": "DanceSchool",
      "@id": "https://www.tangoclubhelsinki.com/#dance-school",
      name: "Tango Club Helsinki",
      url: "https://www.tangoclubhelsinki.com",
    },

    areaServed: {
      "@type": "City",
      name: "Helsinki",
    },

    audience: {
      "@type": "Audience",
      audienceType:
        "Tanssista, liikkeestä ja hyvinvoinnista kiinnostuneet aikuiset",
    },

    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "EUR",
      url: "https://www.tangoclubhelsinki.com/tango-barre-helsinki",
    },

    image: "https://www.tangoclubhelsinki.com/og-image.jpg",
  },

  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.tangoclubhelsinki.com/tango-barre-helsinki#breadcrumb",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Etusivu",
        item: "https://www.tangoclubhelsinki.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tango Barre",
        item: "https://www.tangoclubhelsinki.com/tango-barre-helsinki",
      },
    ],
  },
];

function TangoBarreFI() {
  return (
    <>
      <SEO
        title="Tango Barre Helsingissä | Ryhti, liike ja argentiinalainen tango"
        description="Tutustu Tango Barre -tunteihin Helsingissä. Naisille suunnattu liikuntamuoto, jossa keskitytään eleganttiin kävelyyn, musiikillisuuteen, koristeisiin, ryhtiin ja ilmaisuvoimaiseen argentiinalaiseen tangoon."
        path="/fi/tango-barre"
        jsonLd={jsonLd}
      />
      <HeaderFI />
      <Section className="pt-20 md:pt-28">
        <div className="max-w-[95rem]">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Löydä oma eleganssisi
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.8rem] md:text-[6rem] lg:text-[8rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-16">
              Tango Barre
              <br />
              Helsingissä
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.9rem] leading-[1.8] text-muted-foreground max-w-[80rem] mb-16">
              Suunniteltu naisille, jotka haluavat liikkua itsevarmasti,
              kauniisti ja naisellisesti. Tango Barre antaa aikaa ja tilaa
              tutkia niitä tanssin kauniita yksityiskohtia, joihin tavallisilla
              tunneilla ei aina ole aikaa – eleganttia kävelyä, koristeita,
              musiikillisuutta, ilmaisuvoimaista liikettä ja tanssimisen iloa.
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="flex flex-wrap gap-6">
              <BookingButton
                service={BOOKING_SERVICES.tryOut}
                title="Varaa Tango Barre -tunti"
                description="Tule mukaan viikoittaisille Tango Barre -tunneillemme Helsingissä."
              >
                Varaa kokeilutunti
              </BookingButton>

              <Link
                to="/fi/tapahtumat"
                className="inline-flex items-center justify-center text-[1.6rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
              >
                Tulevat intensiivit
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <Section className="pt-8">
        <AppearOnScroll>
          <Img
            src="/classes/g27.jpeg"
            alt="Naiset harjoittelemassa Tango Barrea Tango Club Helsinki -studiolla"
            className="w-full rounded-[var(--radius)] object-cover"
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Tietoa Tango Barresta
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Tutustu
                <br />
                naisellisen tangon kauneuteen
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Tavallisilla ryhmätunneilla ei aina ole riittävästi aikaa
                  tutkia niitä kauniita yksityiskohtia, jotka tekevät tanssista
                  todella eleganttia. Tango Barre luotiin antamaan naisille
                  juuri sitä aikaa – oma tila liikkeen hiomiseen, naisellisuuden
                  ilmaisemiseen ja argentiinalaisen tangon taiteellisesta
                  puolesta nauttimiseen.
                </p>

                <p>
                  Harjoittelemme yhdessä eleganttia kävelyä, kaunista ryhtiä,
                  upeita ochoja, ilmaisuvoimaisia boleoja, hienovaraisia
                  koristeita ja kaikkia niitä pieniä yksityiskohtia, jotka
                  tuovat tanssiisi itsevarmuutta ja hienostuneisuutta. Jokainen
                  liike tutkitaan huolellisesti, jotta voit tuntea olosi
                  mukavammaksi ja ilmaisuvoimaisemmaksi sekä löytää paremman
                  yhteyden omaan kehoosi.
                </p>

                <p>
                  Jokainen tunti sisältää myös luovia koreografioita, joissa
                  argentiinalaisen tangon elementtejä yhdistellään uusilla ja
                  inspiroivilla tavoilla. Se on mahdollisuus liikkua kauniisti,
                  kehittää omaa tyyliäsi ja yksinkertaisesti nauttia itsellesi
                  omistetusta ajasta kannustavassa naisten yhteisössä.
                </p>
              </div>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <>
              <div className="mx-auto max-w-[38rem] overflow-hidden rounded-[var(--radius)] shadow-xl">
                <iframe
                  className="w-full aspect-[9/16]"
                  src="https://www.youtube.com/embed/BMWSQsKbxpY?si=mVmSKLqk3ADKkIO4"
                  title="Tango Barre -koreografia"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="text-center max-w-[85rem] mx-auto mb-24">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Mitä pääset tutkimaan
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
              Tutustu yksityiskohtiin
              <br />
              jotka saavat sinut loistamaan
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.9rem] leading-[1.8] text-muted-foreground">
              Jokaisella Tango Barre -tunnilla keskitytään kauniisiin
              yksityiskohtiin, jotka tuovat tanssiisi itsevarmuutta, eleganssia
              ja naisellisuutta.
            </p>
          </AppearOnScroll>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AppearOnScroll>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Elegantti kävely
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Kehitä kaunista ryhtiä, tasapainoa ja itsevarmuutta, jotta voit
                kävellä elegantisti sekä tanssilattialla että sen ulkopuolella.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Kauniit koristeet
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Opettele hienovaraisia koristeita, jotka tuovat
                persoonallisuutta, naisellisuutta ja ilmaisua jokaiseen
                liikkeeseen.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Ocho ja boleo
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Hio tekniikkaasi ja tee jokaisesta ochosta ja boleosta
                pehmeämpi, elegantimpi ja ilmaisuvoimaisempi.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Musiikillisuus
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tutustu siihen, miten musiikki inspiroi liikettä, ja opi
                tanssimaan herkemmin ja ilmaisuvoimaisemmin.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={400}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Luova koreografia
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Yhdistä tangoliikkeitä kauniiksi koreografioiksi, jotka
                kehittävät itsevarmuutta, muistia ja taiteellista ilmaisua.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={500}>
            <div className="rounded-[var(--radius)] border border-border p-10 h-full">
              <h3 className="text-[2.2rem] font-semibold mb-5">
                Itsevarmuus ja kauneus
              </h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                Tunne itsesi vahvemmaksi, naisellisemmaksi ja mukavammaksi
                omassa kehossasi samalla, kun nautit jokaisesta askeleesta
                matkallasi.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="text-center max-w-[80rem] mx-auto mb-24">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Viikoittainen aikataulu
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
              Valitse oma
              <br />
              Tango Barre -polkusi
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.9rem] leading-[1.8] text-muted-foreground">
              Naisellisesta tekniikasta koreografiaan – viikoittaiset tuntimme
              auttavat sinua kehittämään itsevarmuutta, eleganssia ja
              ilmaisuvoimaista liikettä matkasi jokaisessa vaiheessa.
            </p>
          </AppearOnScroll>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Tuesday */}
          <AppearOnScroll>
            <div className="border border-border rounded-[var(--radius)] p-12 h-full">
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-8">
                Tiistai
              </p>

              <div className="space-y-10">
                <div>
                  <p className="text-[1.8rem] font-medium mb-2">
                    16:00 – 17:00
                  </p>

                  <h3 className="text-[2.6rem] font-semibold">
                    Tango Barre -koreografia
                  </h3>

                  <p className="text-[1.7rem] text-muted-foreground mt-2">
                    Alkeis- / jatkotaso
                  </p>
                </div>

                <div>
                  <p className="text-[1.8rem] font-medium mb-2">
                    17:00 – 18:00
                  </p>

                  <h3 className="text-[2.6rem] font-semibold">Tango Barre</h3>

                  <p className="text-[1.7rem] text-muted-foreground mt-2">
                    Alkeistaso
                  </p>
                </div>

                <div>
                  <p className="text-[1.8rem] font-medium mb-2">
                    18:00 – 19:30
                  </p>

                  <h3 className="text-[2.6rem] font-semibold">
                    Tango Barre -koreografia
                  </h3>

                  <p className="text-[1.7rem] text-muted-foreground mt-2">
                    Edistyneiden taso
                  </p>
                </div>
                <div>
                  <p className="text-[1.8rem] font-medium mb-2">
                    19:30 – 21:00
                  </p>

                  <h3 className="text-[2.6rem] font-semibold">
                    Tango Barre -koreografia
                  </h3>

                  <p className="text-[1.7rem] text-muted-foreground mt-2">
                    Alkeistaso
                  </p>
                </div>
              </div>
            </div>
          </AppearOnScroll>

          {/* Sunday */}
          {/* Sunday */}
          <AppearOnScroll delay={150}>
            <div className="border border-border rounded-[var(--radius)] p-12 h-full flex flex-col">
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-8">
                Sunnuntai
              </p>

              <div>
                <p className="text-[1.8rem] font-medium mb-2">14:00 – 15:30</p>

                <h3 className="text-[2.6rem] font-semibold">Tango Barre</h3>

                <p className="text-[1.7rem] text-muted-foreground mt-2 mb-8">
                  Edistyneiden taso
                </p>

                <Img
                  loading="lazy"
                  src="/classes/g27.jpeg"
                  alt="Edistyneiden Tango Barre -tunti Helsingissä"
                  className="w-full h-[28rem] object-cover rounded-[var(--radius)]"
                  sizes="100vw"
                />
              </div>

              <div className="mt-10">
                <BookingButton
                  service={BOOKING_SERVICES.tryOut}
                  title="Varaa Tango Barre -tunti"
                  description="Tule mukaan viikoittaisille Tango Barre -tunneillemme Helsingissä."
                >
                  Varaa kokeilutunti
                </BookingButton>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <AppearOnScroll>
            <Img
              loading="lazy"
              src="/neolongas/hanna.jpg"
              alt="Anna Koroleva-Herlan opettamassa Tango Barrea"
              className="w-full h-[70rem] object-cover rounded-[var(--radius)]"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Tutustu opettajaasi
              </p>

              <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
                Luonut
                <br />
                Anna Koroleva-Herlan
              </h2>

              <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
                <p>
                  Anna Koroleva-Herlan loi Tango Barre -tunnit tarjotakseen
                  naisille oman tilan eleganssin, itsevarmuuden ja
                  ilmaisuvoimaisen liikkeen tutkimiseen tavallisten tangotuntien
                  rakenteen ulkopuolella.
                </p>

                <p>
                  Hänen lähestymistapansa yhdistää argentiinalaisen tangon
                  tekniikan baletista inspiroituneeseen harjoitteluun ja auttaa
                  oppilaita kehittämään ryhtiä, eleganttia kävelyä, koristeita
                  ja musiikillisuutta samalla kun voima, kehotietoisuus ja
                  taiteellinen ilmaisu kehittyvät.
                </p>

                <p>
                  Anna on myös <strong>Tango Queensin</strong>luoja,
                  ainutlaatuisen esitysprojektin, jossa oppilaat muuttavat
                  tunneilla oppimansa kauniiksi koreografioiksi ja juhlistavat
                  naisellisuutta, luovuutta ja yhdessä tanssimisen iloa.
                </p>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section>
        <div className="max-w-[85rem] mx-auto text-center">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Kaikki ovat tervetulleita
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-10">
              Koskaan ei ole liian aikaista
              <br />
              eikä liian myöhäistä aloittaa
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="space-y-8 text-[1.9rem] leading-[1.9] text-muted-foreground">
              <p>
                Tango Barre toivottaa tervetulleiksi kaikenikäiset ja
                -taustaiset naiset sekä kaikentasoiset tanssijat. Olitpa
                osallistumassa ensimmäiselle tanssitunnillesi tai sinulla olisi
                jo vuosien kokemus tangosta, jokainen harjoitus voidaan sovittaa
                omaan tahtiisi ja kykyihisi.
              </p>

              <p>
                Et tarvitse notkeutta, aiempaa tanssikokemusta tai tiettyä
                kuntotasoa nauttiaksesi Tango Barresta. Tavoitteena ei ole
                täydellisyys – vaan elegantin liikkeen löytäminen, hyvä olo
                omassa kehossa ja matkasta nauttiminen lämpimässä ja
                kannustavassa ilmapiirissä.
              </p>

              <p>
                Jokainen nainen ansaitsee tilan, jossa hän voi liikkua
                itsevarmasti, ilmaista itseään ja juhlistaa omaa ainutlaatuista
                eleganssiaan. Juuri siitä Tango Barressa on kyse.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <AppearOnScroll delay={300}>
        <div className=" overflow-hidden rounded-[var(--radius)] shadow-xl aspect-video">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/EjKMwZj5zKc?si=lR66PP7gr4pGvBH8"
            title="Tango Barre Tango Club Helsinki -studiolla"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </AppearOnScroll>

      <Section className="mt-12">
        <FAQSection
          title="Usein kysyttyä"
          description="Löydä vastaukset yleisimpiin kysymyksiin Tango Barre -tunneista, Tango Queensista ja harrastuksen aloittamisesta. Kaikenikäiset ja -tasoiset naiset ovat tervetulleita."
          faqs={tangoBarreFaqs}
          buttonText="Varaa kokeilutunti"
          bookingService={BOOKING_SERVICES.tryOut}
          ctaTitle="Löydä oma eleganssisi Tango Barren avulla"
          ctaDescription="Ota aikaa itsellesi, liiku itsevarmasti ja liity lämminhenkiseen naisten yhteisöön. Et tarvitse paria tai aiempaa tanssikokemusta."
        />
      </Section>
      <FooterFI />
    </>
  );
}

export default TangoBarreFI;
