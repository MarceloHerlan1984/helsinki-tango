import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import {
  sanityClient,
  sanityEnabled,
  urlFor,
  eventsQuery,
  type SanityEvent,
} from "@/lib/sanity";
import { format } from "date-fns";
import { helsinkiTime, toHelsinki } from "@/lib/helsinkiTime";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/eventsFI";

type EventCard = {
  id: string;
  href: string;
  title: string;
  description: string | null;
  date: string; // ISO
  time: string | null;
  location: string | null;
  image: string | null;
};

function fromSanity(e: SanityEvent): EventCard {
  return {
    id: e._id,
    href: `/events/${e.slug?.current ?? e._id}`,
    title: e.title,
    description: e.shortDescription ?? e.description ?? null,
    date: e.startDate,
    time: helsinkiTime(e.startDate),
    location: e.location ?? e.venue ?? null,
    image: e.coverImage
      ? urlFor(e.coverImage).width(1200).fit("max").auto("format").url()
      : null,
  };
}

const Tapahtumat = () => {
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [events, setEvents] = useState<EventCard[]>([]);
  const [loading, setLoading] = useState(true);

  console.log(import.meta.env.VITE_SANITY_PROJECT_ID);
  console.log(import.meta.env.VITE_SANITY_DATASET);
  console.log(import.meta.env.VITE_SANITY_API_VERSION);

  useEffect(() => {
    (async () => {
      if (sanityEnabled && sanityClient) {
        try {
          const data = await sanityClient.fetch<SanityEvent[]>(eventsQuery);
          if (data && data.length > 0) {
            setEvents(data.map(fromSanity));
          }
        } catch (err) {
          console.warn("Sanity fetch failed:", err);
        }
      }
      setLoading(false);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Tangotapahtumat ja milongat Helsingissä | Tango Club"
        description="Tutustu argentiinalaisen tangon tapahtumiin, perinteisiin milongoihin, neotango-iltoihin, työpajoihin ja kansainvälisiin festivaaleihin Helsingissä."
        path="/fi/tapahtumat"
      />
      <HeaderFI />
      <Section className="pt-20 md:pt-28">
        <div className="w-full text-center mb-16">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Tapahtumat
            </p>
          </AppearOnScroll>
          <AppearOnScroll delay={100}>
            <>
              <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
                Tangotapahtumat, milongat ja työpajat Helsingissä
              </h1>
              <p className="mt-8 text-[1.8rem] leading-[1.7] text-muted-foreground">
                Tutustu Tango Club Helsinki -studion tuleviin argentiinalaisen
                tangon tapahtumiin, perinteisiin milongoihin, neotango-iltoihin,
                työpajoihin ja kansainvälisiin festivaaleihin. Tule mukaan
                Suomesta ja ympäri maailmaa saapuvien tanssijoiden yhteisöön,
                jossa kaikki kokemustasot ovat tervetulleita.
              </p>
            </>
          </AppearOnScroll>
        </div>

        {loading ? (
          <p className="text-[1.6rem] text-muted-foreground w-full text-left">
            Ladataan…
          </p>
        ) : events.length === 0 ? (
          <p className="text-[1.8rem] text-muted-foreground w-full text-left">
            Tulevia tapahtumia ei ole tällä hetkellä. Tarkista pian uudelleen.
          </p>
        ) : (
          (() => {
            // Build unique months chronologically from events
            const monthMap = new Map<string, Date>();
            [...events]
              .sort(
                (a, b) =>
                  new Date(a.date).getTime() - new Date(b.date).getTime(),
              )
              .forEach((e) => {
                const d = toHelsinki(e.date);
                const key = format(d, "MMMM yyyy");
                if (!monthMap.has(key)) {
                  monthMap.set(key, new Date(d.getFullYear(), d.getMonth(), 1));
                }
              });
            const months = Array.from(monthMap.keys());

            const filteredEvents =
              selectedMonth === "all"
                ? events
                : events.filter(
                    (e) =>
                      format(toHelsinki(e.date), "MMMM yyyy") === selectedMonth,
                  );

            // Group filtered events by month (chronological)
            const grouped = new Map<string, EventCard[]>();
            [...filteredEvents]
              .sort(
                (a, b) =>
                  new Date(a.date).getTime() - new Date(b.date).getTime(),
              )
              .forEach((e) => {
                const key = format(toHelsinki(e.date), "MMMM yyyy");
                if (!grouped.has(key)) grouped.set(key, []);
                grouped.get(key)!.push(e);
              });

            const renderCard = (e: EventCard) => (
              <Link key={e.id} to={e.href} className="group">
                <div className="relative w-full aspect-[5/3.3]  overflow-hidden rounded-[var(--radius)] bg-black mb-6">
                  {e.image && (
                    <img
                      src={`${e.image}`}
                      alt={e.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="text-[1.3rem] uppercase tracking-[0.2rem] text-muted-foreground mb-3">
                  {format(toHelsinki(e.date), "EEEE, MMMM d")}
                  {e.time ? ` · ${e.time}` : ""}
                </p>
                <h2 className="text-[3rem] md:text-[3.6rem] font-semibold leading-[1.15] mb-3">
                  {e.title}
                </h2>
                {e.location && (
                  <p className="text-[1.6rem] text-muted-foreground">
                    {e.location}
                  </p>
                )}
              </Link>
            );

            return (
              <div className="w-full">
                {/* Month filter chips */}
                <div className="w-full mb-16 -mx-6 md:mx-0 px-6 md:px-0 overflow-x-auto scrollbar-hide">
                  <div className="flex gap-3 min-w-max md:flex-wrap">
                    {["all", ...months].map((m) => {
                      const isActive = selectedMonth === m;
                      const label = m === "all" ? "All Events" : m;
                      return (
                        <button
                          key={m}
                          onClick={() => setSelectedMonth(m)}
                          className={`px-5 py-2 rounded-full border text-[1.4rem] whitespace-nowrap transition-all duration-300 ${
                            isActive
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-transparent text-foreground border-border hover:border-foreground/40"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedMonth === "all" ? (
                  <div className="flex flex-col gap-20">
                    {Array.from(grouped.entries()).map(([month, list]) => (
                      <div key={month}>
                        <h3 className="text-[2rem] md:text-[2.4rem] font-semibold mb-10 text-left">
                          {month}
                        </h3>
                        <div className="grid w-full gap-x-12 gap-y-20 md:grid-cols-2 text-left">
                          {list.map(renderCard)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid w-full gap-x-12 gap-y-20 md:grid-cols-2 text-left">
                    {filteredEvents.map(renderCard)}
                  </div>
                )}
              </div>
            );
          })()
        )}
      </Section>
      <Section className="pt-32 pb-10">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Miksi osallistua tangotapahtumiin Helsingissä?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki kokoaa yhteen tanssijoita Suomesta ja ympäri
            maailmaa monipuolisen argentiinalaisen tangon tapahtumatarjonnan
            kautta. Perinteisistä milongoista ja moderneista neotango-illoista
            kansainvälisten opettajien intensiivisiin työpajoihin jokainen
            tapahtuma on suunniteltu auttamaan sinua kehittymään tanssijana ja
            samalla osaksi lämminhenkistä sosiaalista yhteisöä.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tapahtumamme ovat avoimia kaikentasoisille tanssijoille. Olitpa
            täysin uusi tanssija tai jo vuosia tanssinut, löydät mahdollisuuksia
            oppia, harjoitella, tavata uusia ihmisiä ja nauttia argentiinalaisen
            tangon ainutlaatuisesta tunnelmasta Helsingissä.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Järjestämme ympäri vuoden viikoittaisia tanssi-iltoja,
            teemamilongoja, kansainvälisiä työpajoja, esityksiä ja festivaaleja,
            joissa esiintyy tunnettuja tango-opettajia ja DJ:itä Argentiinasta
            ja Euroopasta. Jokaisessa tapahtumassa panostamme laadukkaaseen
            opetukseen, hyvään musiikkiin ja ikimuistoisten kokemusten luomiseen
            yhteisöllemme.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Perinteiset milongat Helsingissä
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Milonga on argentiinalaisen tangon sydän. Se on paikka, jossa
            tanssijat kokoontuvat jakamaan musiikkia, läheisyyttä ja sosiaalista
            tanssia lämpimässä ja kunnioittavassa ilmapiirissä. Tango Club
            Helsinki -studion perinteiset milongat toivottavat tervetulleiksi
            sekä paikalliset tanssijat että kansainväliset vieraat, jotka
            etsivät aitoa tangokokemusta Suomessa.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Milongoissamme tanssitaan huolella valittujen tangon, valssin ja
            milongan tandakokonaisuuksien tahtiin. Noudatamme argentiinalaisen
            sosiaalisen tanssin perinteistä rakennetta ja samalla nautimme
            yhdestä Helsingin lämminhenkisimmistä tangoyhteisöistä.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Olitpa vierailemassa Helsingissä tai yhteisömme vakituinen jäsen,
            viikoittaiset milongamme tarjoavat erinomaisen mahdollisuuden
            harjoitella, kehittää musikaalisuutta, tavata uusia tanssipareja ja
            kokea argentiinalaisen tangon todellinen henki.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Neotango-illat
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Neotango tarjoaa raikkaan ja luovan lähestymistavan
            argentiinalaiseen tangoon yhdistämällä perinteisen tekniikan
            nykyaikaiseen musiikkiin. Neotango-iltojemme aikana tanssijat voivat
            tutkia improvisaatiota, monipuolista musiikkia ja vapaampaa
            sosiaalisen tanssin tyyliä.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Luvassa on huolella valittuja soittolistoja, jotka sisältävät
            elektronista tangoa, vaihtoehtoista musiikkia, maailmanmusiikkia ja
            moderneja rytmejä säilyttäen samalla yhteyden, kommunikaation ja
            improvisaation, jotka tekevät argentiinalaisesta tangosta niin
            ainutlaatuisen.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Olitpa kiinnostunut neotangosta tai nautit jo vaihtoehtoisesta
            tangomusiikista, tapahtumamme tarjoavat rennon ympäristön kokeilla
            uutta, tavata uusia ihmisiä ja laajentaa omaa tanssiasi perinteisen
            tangon ulkopuolelle.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Kansainväliset tangotyöpajat
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tangotyöpajamme Helsingissä on suunniteltu tanssijoille, jotka
            haluavat syventää argentiinalaisen tangon ymmärrystään
            viikoittaisten tuntien ulkopuolella. Tango Club Helsinki järjestää
            ympäri vuoden intensiivisiä työpajoja kokeneiden Argentiinasta ja
            Euroopasta tulevien opettajien johdolla. Aiheita ovat muun muassa
            tekniikka, musikaalisuus, yhteys, improvisaatio ja sosiaalinen
            tanssi.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Jokainen työpaja keskittyy käytännön taitoihin, jotka voivat
            parantaa tanssiasi heti. Aiheisiin kuuluvat kävelytekniikka,
            syleily, musiikin tulkinta, tanssilattialla liikkuminen, milonga,
            tango vals, neotango ja edistyneemmän sosiaalisen tanssin tekniikat.
            Työpajat sopivat sekä motivoituneille aloittelijoille että
            kokeneille tanssijoille, jotka haluavat hioa tekniikkaansa.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Kutsumalla kansainvälisesti tunnettuja tangon ammattilaisia
            tarjoamme Suomessa tanssiville ainutlaatuisen mahdollisuuden oppia
            erilaisista opetustyyleistä ilman, että Helsingistä tarvitsee lähteä
            muualle. Jokainen työpaja yhdistää korkeatasoisen opetuksen ja
            ystävällisen ilmapiirin, joka kannustaa uteliaisuuteen, luovuuteen
            ja jatkuvaan oppimiseen.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div className="">
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Tangofestivaalit Helsingissä
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki järjestää ylpeänä kansainvälisiä
            tangofestivaaleja, jotka kokoavat yhteen tanssijoita, opettajia ja
            DJ:itä eri puolilta Eurooppaa ja Argentiinaa. Tapahtumat tarjoavat
            useita päiviä työpajoja, sosiaalista tanssia, esityksiä ja
            unohtumattomia kokemuksia kaikille argentiinalaisen tangon
            ystäville.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Festivaaleillamme yhdistyvät perinteinen tango, neotango ja
            nykyaikaiset lähestymistavat sosiaaliseen tanssiin. Näin syntyy
            inspiroiva ympäristö, jossa tanssijat voivat oppia kansainvälisesti
            arvostetuilta artisteilta ja samalla luoda pitkäaikaisia
            ystävyyssuhteita maailmanlaajuisessa tangoyhteisössä.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Asutpa Suomessa tai matkustat ulkomailta, festivaalimme tarjoavat
            mahdollisuuden kokea maailmanluokan tango-opetusta, poikkeuksellista
            musiikkia, lämminhenkisiä milongoja ja eläväistä tunnelmaa, joka
            tekee Helsingistä kiinnostavan kohteen argentiinalaisen tangon
            ystäville.
          </p>
        </div>
      </Section>

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <Section>
          <div className="text-center w-full max-w-[80rem] mx-auto">
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
              Usein kysyttyä Helsingin tangotapahtumista
            </h2>
            <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
              Löydä vastaukset yleisimpiin kysymyksiin Helsingin
              argentiinalaisen tangon tapahtumista, milongoista, työpajoista ja
              festivaaleista. Saat tietoa ilmoittautumisesta, siitä mitä
              tapahtumissa voi odottaa, tarvitsetko tanssiparin ja kuinka voit
              nauttia ensimmäisestä Tango Club Helsinki -tapahtumastasi.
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
              Onko sinulla vielä kysyttävää?
            </h3>
            <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
              Autamme mielellämme! Lähetä meille viesti sähköpostitse tai ota
              yhteyttä Instagramissa, Facebookissa tai TikTokissa. Vastaamme
              sinulle mahdollisimman pian.
            </p>

            <a
              href="/fi/yhteystiedot"
              className="inline-block  px-8 py-3 text-[1.6rem] font-medium bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
            >
              Ota yhteyttä
            </a>
          </div>
        </Section>
      </div>

      <FooterFI />
    </div>
  );
};

export default Tapahtumat;
