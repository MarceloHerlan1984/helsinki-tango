import { BOOKING_SERVICES } from "@/config/booking";
import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import { beginnerCourse } from "@/data/beginnerCourse";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import FAQ from "../FAQ";
import EditorialCard from "@/components/editorial/EditorialCard";
import { beginnerFaq, beginnerOptions } from "@/data/beginnerFI";
import EditorialLink from "@/components/editorial/EditorialLink";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PhotGallery from "@/components/PhotGallery";
import BookingButton from "@/components/BookingButton";
import Img from "@/components/Img";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";

const beginnersJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Argentiinalaisen tangon alkeistunnit Helsingissä",
  description:
    "Argentiinalaisen tangon alkeistunnit Helsingissä täysille aloittelijoille. Opi tangon perusteet tutustumistunneilla, alkeiskursseilla, intensiivityöpajoissa ja yksityistunneilla.",
  provider: {
    "@type": "Organization",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com",
  },
  areaServed: "Helsinki, Finland",
  inLanguage: "fi",
  educationalLevel: "Beginner",
  teaches: [
    "Argentine Tango",
    "Walking",
    "Connection",
    "Posture",
    "Navigation",
    "Musicality",
    "Social Dancing",
  ],
};

export default function () {
  return (
    <>
      <SEO
        title="Argentiinalainen tango alkeet Helsingissä – ei paria tarvita"
        description="Aloita argentiinalainen tango: alkeiskurssi alkaa 7.1. ja 10.1., kokeiletunti 15 €. Ei paria eikä kokemusta. Tunnit englanniksi."
        path="/fi/aloittelijat"
        jsonLd={beginnersJsonLd}
      />
      {/* Hero */}
      <HeaderFI />
      <Section className="pt-20 md:pt-28">
        <div className="w-full max-w-[100rem]">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-8">
              Argentiinalainen tango · Aloittelijat · Helsinki
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[4rem] md:text-[5.8rem] font-semibold leading-[1.08] tracking-[-0.02em] mb-10">
              Argentiinalaisen tangon alkeet Helsingissä – opi tango alusta alkaen
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className=" text-[2rem] leading-[1.9] text-muted-foreground">
              Mietitkö argentiinalaisen tangon kokeilemista ensimmäistä kertaa?
              Olet oikeassa paikassa. Tango Club Helsinki -studiolla oppiminen
              on helppoa, lämminhenkistä ja mukavaa myös täysille
              aloittelijoille. Etsitpä uutta harrastusta, luovaa haastetta tai
              tapaa tavata uusia ihmisiä, alkeisohjelmamme ohjaavat sinua askel
              askeleelta aivan ensimmäisestä syleilystä lähtien.
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="flex flex-wrap gap-8 mt-12 text-[1.6rem] text-muted-foreground">
              <span>✓ Et tarvitse paria</span>
              <span>✓ Ei aiempaa kokemusta</span>
              <span>✓ Tunnit englanniksi</span>
              <span>✓ Ystävällinen kansainvälinen yhteisö</span>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      {/* Hero Image */}
      <Section>
        <AppearOnScroll className="w-full mt-4">
          <Img
            src="/classes/g40.jpg"
            alt="Aloittelijat opettelemassa argentiinalaista tangoa Tango Club Helsinki -studiolla"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16 / 9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Jokainen aloittaa aloittelijana</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Ensimmäiselle argentiinalaisen tangon tunnille tuleminen voi tuntua
          jännittävältä ja hieman pelottavaltakin. Moni uskoo tarvitsevansa
          rytmitajua, aiempaa tanssikokemusta tai jopa parin ennen kuin voi
          aloittaa. Todellisuudessa mitään näistä ei tarvita. Jokainen kokenut
          tangotanssija seisoi joskus juuri siinä, missä sinä nyt olet,
          ottamassa aivan ensimmäisiä askeleitaan.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Tango Club Helsinki -studiolla alkeistunnit on suunniteltu nimenomaan
          ihmisille, jotka eivät ole koskaan tanssineet argentiinalaista tangoa.
          Opetamme rauhallisessa tahdissa ja keskitymme niihin perusasioihin,
          jotka tekevät tangosta luontevaa ja nautinnollista. Monimutkaisten
          kuvioiden ulkoa opettelun sijaan opit kävelemään itsevarmasti, luomaan
          yhteyden toiseen ihmiseen ja ymmärtämään musiikkia askel kerrallaan.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Kenenkään ei tarvitse suorittaa eikä kenenkään odoteta osaavan kaikkea
          heti. Tangon oppiminen on matka, ja jokainen tunti on tilaisuus löytää
          jotain uutta ja nauttia matkasta. Moni oppilaistamme tulee etsimään
          pelkkää uutta harrastusta ja löytää lämminhenkisen kansainvälisen
          yhteisön, jossa oppiminen, musiikki ja ystävyys kohtaavat.
        </p>
      </Section>
      <Section>
        <h2 className={sectionTitle}>
          Mikä tekee argentiinalaisesta tangosta niin erityisen?
        </h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Argentiinalainen tango ei ole kuin mikään muu tanssi. Valmiiden
          koreografioiden sijaan jokainen tanssi syntyy hetkessä improvisaation,
          musiikillisuuden ja yhteyden kautta. Jokaisesta syleilystä tulee
          sanaton keskustelu, jossa kaksi ihmistä tulkitsee musiikkia yhdessä –
          siksi jokainen tango on täysin ainutlaatuinen.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Yli sata vuotta sitten Buenos Airesissa syntynyt argentiinalainen
          tango on kehittynyt maailmanlaajuiseksi sosiaaliseksi tanssiksi, josta
          nauttivat kaikenikäiset ja -taustaiset ihmiset. Nykyään miljoonat
          tanssijat kokoontuvat viikoittain tangoklubeille, festivaaleille ja
          milongoihin ympäri maailmaa jakamaan musiikkia, kulttuuria ja
          inhimillistä yhteyttä tanssin kautta.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Yksi argentiinalaisen tangon kauneimmista puolista on se, ettei se
          vaadi urheilullisuutta tai aiempaa tanssikokemusta. Painopiste ei ole
          näyttävissä liikkeissä vaan tasapainon, ryhdin, kommunikaation ja
          kuuntelemisen kehittämisessä – sekä tanssiparia että musiikkia
          kohtaan. Kun itsevarmuutesi kasvaa, kasvaa myös vapautesi improvisoida
          luontevasti.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Jokainen tunti kartuttaa käytännön taitoja, jotka pysyvät mukanasi
          vuosia. Opit liikkumaan mukavasti toisen ihmisen kanssa, ymmärtämään
          tangomusiikin rakennetta ja nauttimaan sosiaalisesta tanssista
          rennossa ilmapiirissä. Monelle tangosta tulee paljon enemmän kuin
          harrastus – siitä tulee elinikäinen intohimo ja portti kansainväliseen
          yhteisöön.
        </p>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4">
          <Img
            src="/classes/g14.jpg"
            alt="Aloittelijat opettelemassa argentiinalaista tangoa Tango Club Helsinki -studiolla"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16 / 9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <h2 className={sectionTitle}>
          Miksi tuhannet ihmiset valitsevat argentiinalaisen tangon
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mt-10">
          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              Aitoa inhimillistä yhteyttä
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Tangoa tanssitaan yhdessä, ja siinä syntyy ainutlaatuinen yhteys
              liikkeen, luottamuksen ja kommunikaation kautta.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              Kokonaisvaltaista aivojumppaa
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Kehitä keskittymiskykyä, muistia ja koordinaatiota samalla kun
              opit jotain luovaa ja nautinnollista.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              Kansainvälinen yhteisö
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Tango yhdistää ihmisiä kaikkialla maailmassa. Tänään tanssit
              Helsingissä, huomenna Buenos Airesissa, Berliinissä tai Tokiossa.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              Kaunista musiikkia
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Tutustu kulta-ajan ajattomiin orkestereihin sekä moderneihin
              tulkintoihin ja nykytangoon.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">Sopii kaikille</h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Iästä tai aiemmasta kokemuksesta riippumatta argentiinalaista
              tangoa voi oppia askel askeleelta omaan tahtiin.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              Taito koko elämäksi
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Toisin kuin moni muu harrastus, tango on jotain, josta voi nauttia
              vuosikymmeniä ja löytää siitä jatkuvasti uusia mahdollisuuksia.
            </p>
          </div>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Löydä sinulle sopivin tapa aloittaa</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Jokainen aloittaa tangomatkansa eri tavalla. Osa haluaa kokeilla yhtä
          tuntia ennen kurssille sitoutumista, toiset oppivat mieluiten
          intensiivisesti viikonlopun aikana tai saavat henkilökohtaista
          ohjausta yksityistunneilla. Oli oppimistyylisi mikä tahansa, Tango
          Club Helsinki -studiolta löytyy aloittelijalle sopiva vaihtoehto.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          {beginnerOptions.map((item) => (
            <EditorialCard key={item.title}>
              <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
                {item.eyebrow}
              </p>

              <h3 className="text-[3rem] font-semibold mb-6">{item.title}</h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
                {item.description}
              </p>

              <EditorialLink to={item.link}>{item.label}</EditorialLink>
            </EditorialCard>
          ))}
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>
          Mitä ensimmäiseltä tunnilta voi odottaa?
        </h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Uuden aloittaminen voi jännittää, mutta ensimmäinen argentiinalaisen
          tangon tuntisi on suunniteltu rennoksi, lämminhenkiseksi ja mukavaksi.
          Kukaan ei paineista sinua suorittamaan, koreografioita ei tarvitse
          opetella ulkoa eikä kenenkään odoteta osaavan tanssia valmiiksi.
          Autamme sinua yksinkertaisesti löytämään perusasiat askel askeleelta.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              step: "01",
              title: "Tutustu opettajaan",
              description:
                "Toivotamme sinut tervetulleeksi studiolle, esittelemme tunnin ja kerromme miten kaikki toimii ennen kuin tunti alkaa.",
            },
            {
              step: "02",
              title: "Opi perusasiat",
              description:
                "Tutustut ryhtiin, tasapainoon, kävelyyn ja syleilyyn – argentiinalaisen tangon olennaisiin perusteisiin.",
            },
            {
              step: "03",
              title: "Tanssi itsevarmasti",
              description:
                "Tunnin aikana harjoittelet yksinkertaisia harjoituksia, jotka auttavat sinua tuntemaan olosi mukavaksi ja luomaan yhteyden.",
            },
            {
              step: "04",
              title: "Nauti kokemuksesta",
              description:
                "Ensimmäisen tuntisi päätteeksi ymmärrät jo, miksi miljoonat ihmiset ympäri maailmaa rakastavat argentiinalaista tangoa.",
            },
          ].map((item) => (
            <EditorialCard key={item.step}>
              <p className="text-[1.4rem] tracking-[0.25rem] uppercase text-muted-foreground mb-4">
                Vaihe {item.step}
              </p>

              <h3 className="text-[2.8rem] font-semibold mb-5">{item.title}</h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                {item.description}
              </p>
            </EditorialCard>
          ))}
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4">
          <Img
            src="/classes/g2.jpg"
            alt="Aloittelijat opettelemassa argentiinalaista tangoa Tango Club Helsinki -studiolla"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16 / 9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      {/* Hero Section */}
      <Section>
        <div className="text-center w-full max-w-[80rem] mx-auto">
          <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
            Kysyttävää ennen ensimmäistä tuntia?
          </h2>
          <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
            Löydä vastaukset yleisimpiin kysymyksiin tangotunneistamme,
            alkeiskursseista, yksityistunneista, milongoista ja siitä, miten
            pääset alkuun Tango Club Helsinki -studiolla.
          </p>
        </div>
      </Section>

      {/* FAQ Accordion */}
      <Section>
        <div className="max-w-[80rem] w-full mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {beginnerFaq.map((faq, index) => (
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

      <Section>
        <h2 className={sectionTitle}>
          Argentiinalainen tango ja suomalainen tango
        </h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Vaikka niillä on yhteinen sana <strong>”tango”</strong>,
          argentiinalainen tango ja suomalainen tango ovat kaksi eri
          tanssiperinnettä, joilla on oma historiansa, musiikkinsa ja
          liikekielensä. Molemmat ovat kauniita seuratansseja, mutta ne
          tarjoavat hyvin erilaisen kokemuksen tanssilattialla.
        </p>

        <div className="w-full overflow-x-auto rounded-[var(--radius)] border border-border">
          <table className="w-full text-left">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                <th className="p-6 text-[1.7rem] font-semibold">Ominaisuus</th>
                <th className="p-6 text-[1.7rem] font-semibold">
                  Argentiinalainen tango
                </th>
                <th className="p-6 text-[1.7rem] font-semibold">
                  Suomalainen tango
                </th>
              </tr>
            </thead>

            <tbody className="text-[1.7rem]">
              <tr className="border-b border-border">
                <td className="p-6 font-medium">Alkuperä</td>
                <td className="p-6 text-muted-foreground">
                  Buenos Aires ja Montevideo
                </td>
                <td className="p-6 text-muted-foreground">Suomi</td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Musiikki</td>
                <td className="p-6 text-muted-foreground">
                  Perinteiset tango-orkesterit, valssi ja milonga sekä moderni
                  tangomusiikki
                </td>
                <td className="p-6 text-muted-foreground">
                  Suomalainen tango omine pohjoismaisine musiikkiperinteineen
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Tyyli</td>
                <td className="p-6 text-muted-foreground">
                  Improvisoitu paritanssi
                </td>
                <td className="p-6 text-muted-foreground">
                  Rakenteeltaan säännönmukaisempi seuratanssi
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Syleily</td>
                <td className="p-6 text-muted-foreground">
                  Lähi- tai avosyleily tanssin mukaan
                </td>
                <td className="p-6 text-muted-foreground">
                  Tanssitaan yleensä tiiviissä lavatanssiotteessa
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Liike</td>
                <td className="p-6 text-muted-foreground">
                  Kiertävää, improvisoitua ja mihin tahansa tanssilattiaan
                  mukautuvaa
                </td>
                <td className="p-6 text-muted-foreground">
                  Pehmeää, soljuvaa ja eteenpäin etenevää liikettä
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Tanssitapahtumat</td>
                <td className="p-6 text-muted-foreground">
                  Milongat ja kansainväliset tangofestivaalit
                </td>
                <td className="p-6 text-muted-foreground">
                  Suomalaiset tanssilavat ja perinteiset tanssi-illat
                </td>
              </tr>

              <tr>
                <td className="p-6 font-medium">Painopiste</td>
                <td className="p-6 text-muted-foreground">
                  Yhteys, musiikillisuus ja improvisaatio
                </td>
                <td className="p-6 text-muted-foreground">
                  Elegantti liike ja suomalainen tangokulttuuri
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-16 space-y-8">
          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Argentiinalainen tango ja suomalainen tango eivät kilpaile keskenään
            – ne ovat kaksi eri ilmentymää samasta paritanssin intohimosta.
            Siinä missä suomalainen tango kehitti oman musiikillisen
            identiteettinsä Pohjois-Euroopassa, argentiinalainen tango kehittyy
            edelleen ympäri maailmaa improvisoituna seuratanssina, joka rakentuu
            yhteydelle, musiikillisuudelle ja luovuudelle.
          </p>

          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Moni oppilaistamme harrastaa suomalaista tangoa jo ennen
            argentiinalaiseen tangoon tutustumista. Toiset eivät ole tanssineet
            koskaan aiemmin ja valitsevat yksinkertaisesti sen tyylin, joka
            puhuttelee heitä. Valitsitpa kumman tahansa polun, argentiinalaisen
            tangon oppiminen tarjoaa ainutlaatuisen mahdollisuuden tutkia
            liikettä, kommunikaatiota ja musiikkia täysin uudella tavalla.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Argentiinalainen tango ja Neotango</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Yksi useimmin kuulemistamme kysymyksistä on, kannattaako aloittaa
          perinteisestä argentiinalaisesta tangosta vai Neotangosta. Hyvä
          uutinen on, että nämä kaksi tyyliä eivät ole vastakohtia – ne
          liittyvät läheisesti toisiinsa. Neotango kasvoi argentiinalaisen
          tangon perustalta ja käyttää samoja tasapainon, yhteyden ja
          pariviestinnän periaatteita, mutta tutkii erilaista musiikkia ja
          nykyaikaisempaa tunnelmaa.
        </p>

        <div className="w-full overflow-x-auto rounded-[var(--radius)] border border-border">
          <table className="w-full text-left">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                <th className="p-6 text-[1.7rem] font-semibold">Ominaisuus</th>
                <th className="p-6 text-[1.7rem] font-semibold">
                  Argentiinalainen tango
                </th>
                <th className="p-6 text-[1.7rem] font-semibold">Neotango</th>
              </tr>
            </thead>

            <tbody className="text-[1.7rem]">
              <tr className="border-b border-border">
                <td className="p-6 font-medium">Musiikki</td>
                <td className="p-6 text-muted-foreground">
                  Perinteiset tango-orkesterit
                </td>
                <td className="p-6 text-muted-foreground">
                  Elektronista, vaihtoehtoista ja nykyaikaista musiikkia
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Improvisaatio</td>
                <td className="p-6 text-muted-foreground">
                  Vahva painotus perinteiseen tangon liikekieleen
                </td>
                <td className="p-6 text-muted-foreground">
                  Enemmän vapautta kokeilla ja tutkia liikettä
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Tunnelma</td>
                <td className="p-6 text-muted-foreground">
                  Perinteiset milongat
                </td>
                <td className="p-6 text-muted-foreground">
                  Rennot ja nykyaikaiset tanssi-illat
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Tekniikka</td>
                <td className="p-6 text-muted-foreground">
                  Yhteys, ryhti, syleily ja musiikillisuus
                </td>
                <td className="p-6 text-muted-foreground">
                  Samat perusteet, laajemmat liikemahdollisuudet
                </td>
              </tr>

              <tr>
                <td className="p-6 font-medium">Sopii parhaiten</td>
                <td className="p-6 text-muted-foreground">
                  Perinteisen tangokulttuurin ja -musiikin ystäville
                </td>
                <td className="p-6 text-muted-foreground">
                  Tanssijoille, jotka nauttivat modernista musiikista ja
                  luovasta kokeilusta
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-16 space-y-8">
          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Tango Club Helsinki -studiolla uskomme, että vahvimmat Neotangon
            tanssijat ovat niitä, jotka rakentavat ensin tukevan perustan
            argentiinalaisessa tangossa. Kun oppii kävelemään, syleilemään,
            liikkumaan tanssilattialla ja kommunikoimaan parin kanssa, Neotangon
            tarjoamasta luovasta vapaudesta on paljon helpompi nauttia.
          </p>

          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Siksi moni oppilaistamme aloittaa argentiinalaisen tangon
            alkeistunneilta ja löytää Neotangon myöhemmin omien työpajojen,
            viikoittaisten tuntien ja tanssi-iltojen kautta. Sen sijaan että
            valitsisivat toisen, monet tanssijat nauttivat molemmista tyyleistä
            musiikin, tapahtuman ja haetun kokemuksen mukaan.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Argentiinalainen tango ja Tango Barre</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Vaikka molemmissa on kyse intohimosta liikkeeseen, argentiinalaisella
          tangolla ja Tango Barrella on hyvin eri tarkoitus. Argentiinalainen
          tango on paritanssi, joka perustuu kommunikaatioon, musiikillisuuteen
          ja improvisaatioon, kun taas Tango Barre on yksin tehtävä
          liikuntatunti, joka ammentaa tangon ryhdistä, tasapainosta ja
          kehonhallinnasta. Ne eivät korvaa toisiaan vaan täydentävät toisiaan
          täydellisesti.
        </p>

        <div className="w-full overflow-x-auto rounded-[var(--radius)] border border-border">
          <table className="w-full text-left">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                <th className="p-6 text-[1.7rem] font-semibold">Ominaisuus</th>
                <th className="p-6 text-[1.7rem] font-semibold">
                  Argentiinalainen tango
                </th>
                <th className="p-6 text-[1.7rem] font-semibold">Tango Barre</th>
              </tr>
            </thead>

            <tbody className="text-[1.7rem]">
              <tr className="border-b border-border">
                <td className="p-6 font-medium">Pari</td>
                <td className="p-6 text-muted-foreground">
                  Tanssitaan parin kanssa
                </td>
                <td className="p-6 text-muted-foreground">
                  Yksilöharjoittelua
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Painopiste</td>
                <td className="p-6 text-muted-foreground">
                  Yhteys, improvisaatio ja musiikillisuus
                </td>
                <td className="p-6 text-muted-foreground">
                  Voima, ryhti, liikkuvuus ja tasapaino
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Musiikki</td>
                <td className="p-6 text-muted-foreground">
                  Tango, valssi ja milonga
                </td>
                <td className="p-6 text-muted-foreground">
                  Monipuolista ja inspiroivaa musiikkia
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Päätavoite</td>
                <td className="p-6 text-muted-foreground">
                  Oppia tanssimaan itsevarmasti muiden kanssa
                </td>
                <td className="p-6 text-muted-foreground">
                  Kehittää kehotietoisuutta ja fyysistä kuntoa
                </td>
              </tr>

              <tr>
                <td className="p-6 font-medium">Sopii erinomaisesti</td>
                <td className="p-6 text-muted-foreground">
                  Kaikille, jotka haluavat oppia seuratanssia
                </td>
                <td className="p-6 text-muted-foreground">
                  Tanssijoille ja ei-tanssijoille, jotka haluavat parantaa
                  liikkeen laatua
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-16 space-y-8">
          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Moni aloittelija huomaa, että argentiinalaisen tangon ja Tango
            Barren yhdistäminen auttaa etenemään mukavammin. Parantunut ryhti,
            vahvemmat jalat, parempi tasapaino ja kasvanut kehotietoisuus saavat
            tangon oppimisen tuntumaan luontevammalta ja nautinnollisemmalta.
          </p>

          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Olipa tavoitteesi kehittyä paremmaksi tanssijaksi tai
            yksinkertaisesti nauttia ainutlaatuisesta tavasta liikkua,
            argentiinalaisen tangon ja Tango Barren yhdistelmä tarjoaa sekä
            taiteellista ilmaisua että fyysistä hyvinvointia.
          </p>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4">
          <Img
            src="/milongas/milonga11.jpg"
            alt="Aloittelijat opettelemassa argentiinalaista tangoa Tango Club Helsinki -studiolla"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16 / 9" }}
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Sinun tangomatkasi</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Jokainen tanssija aloittaa yhdestä askeleesta. Argentiinalaisessa
          tangossa ei ole kyse täydellisyyden saavuttamisesta yhdessä yössä –
          kyse on matkasta nauttimisesta. Näin tyypillinen oppimispolku näyttää
          monella oppilaallamme.
        </p>

        <div className="relative max-w-[90rem] mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border hidden md:block" />

          {[
            {
              title: "Ensimmäinen tuntisi",
              time: "Viikko 1",
              description:
                "Opi ensimmäiset askeleesi, tutustu syleilyyn ja koe se ainutlaatuinen yhteys, joka tekee argentiinalaisesta tangosta niin erityisen.",
            },
            {
              title: "Itsevarmuus kasvaa",
              time: "Kuukausi 1",
              description:
                "Tunnet olosi mukavaksi kävellessäsi parin kanssa, ymmärrät musiikkia ja alat tanssia yksinkertaisia yhdistelmiä luontevasti.",
            },
            {
              title: "Ensimmäinen milongasi",
              time: "Kuukaudet 2–3",
              description:
                "Osallistu tanssi-iltaan, tapaa muita tanssijoita ja koe Helsingin lämminhenkinen tangoyhteisö.",
            },
            {
              title: "Tutustu uusiin tyyleihin",
              time: "Kuukaudet 4–6",
              description:
                "Jatka jatkokursseille, tutustu valssiin, milongaan ja jopa Neotangoon ja kehitä samalla omaa tanssityyliäsi.",
            },
            {
              title: "Tanssi missä tahansa",
              time: "1 vuosi ja siitä eteenpäin",
              description:
                "Matkusta, osallistu festivaaleille ja nauti tanssimisesta ihmisten kanssa ympäri maailmaa. Argentiinalaisesta tangosta tulee elinikäinen harrastus ja kansainvälinen yhteisö.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="relative flex gap-8 md:gap-12 mb-16 group"
            >
              {/* Timeline Dot */}
              <div
                className="
            relative
            z-10
            w-10
            h-10
            rounded-full
            border-2
            border-[hsl(var(--editorial-text))]
            bg-background
            flex
            items-center
            justify-center
            font-semibold
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:bg-[hsl(var(--editorial-text))]
            group-hover:text-background
          "
              >
                {index + 1}
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="uppercase tracking-[0.25rem] text-[1.3rem] text-muted-foreground mb-3">
                  {item.time}
                </p>

                <h3 className="text-[2.8rem] font-semibold mb-4">
                  {item.title}
                </h3>

                <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <div className="grid lg:grid-cols-[380px_1fr] gap-16 items-center">
          <Img
            src="/classes/ale4.jpg"
            alt="Alejandro Herlan opettamassa argentiinalaista tangoa Helsingissä"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "4/5" }}
            loading="lazy"
            sizes="100vw"
          />

          <div>
            <p className="uppercase tracking-[0.3rem] text-[1.4rem] text-muted-foreground mb-6">
              Tutustu opettajaasi
            </p>

            <h2 className={sectionTitle}>
              Opi kokeneelta argentiinalaisen tangon opettajalta
            </h2>

            <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
              Alejandro Herlan on opettanut argentiinalaista tangoa yli 25
              vuoden ajan ja auttanut tuhansia oppilaita löytämään seuratanssin
              ilon. Alun perin Buenos Airesista kotoisin oleva Alejandro on
              opettanut työpajoissa, festivaaleilla ja säännöllisillä tunneilla
              16 maassa keskittyen aina yhteyteen, musiikillisuuteen sekä
              selkeään ja aloittelijaystävälliseen opetukseen.
            </p>

            <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-10">
              Olipa tämä aivan ensimmäinen tanssituntisi tai palaatpa tangon
              pariin vuosien jälkeen, opit lämminhenkisessä ympäristössä, jossa
              jokaista oppilasta kannustetaan etenemään omaan tahtiinsa.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              <div className="rounded-[var(--radius)] border border-border p-6 text-center">
                <h3 className="text-[3rem] font-semibold">15+</h3>
                <p className="text-[1.5rem] text-muted-foreground">
                  Vuotta opetusta
                </p>
              </div>

              <div className="rounded-[var(--radius)] border border-border p-6 text-center">
                <h3 className="text-[3rem] font-semibold">16</h3>
                <p className="text-[1.5rem] text-muted-foreground">Maata</p>
              </div>

              <div className="rounded-[var(--radius)] border border-border p-6 text-center">
                <h3 className="text-[3rem] font-semibold">500+</h3>
                <p className="text-[1.5rem] text-muted-foreground">Oppilasta</p>
              </div>

              <div className="rounded-[var(--radius)] border border-border p-6 text-center">
                <h3 className="text-[2rem] font-semibold">★★★★★</h3>
                <p className="text-[1.5rem] text-muted-foreground">
                  Google-arvostelua
                </p>
              </div>
            </div>

            <EditorialLink to="/fi/tietoa-meista">
              Lue lisää Alejandrosta
            </EditorialLink>
          </div>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Tulevat alkeistunnit ja työpajat</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Valmis ottamaan ensimmäisen askeleesi? Valitse vaihtoehto, joka sopii
          parhaiten aikatauluusi ja oppimistyyliisi. Halusitpa kokeilla
          yksittäistä tuntia, osallistua alkeiskurssille tai oppia
          yksityistunneilla, autamme sinua aloittamaan tangomatkasi.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          {[
            {
              title: "Tutustumistunti",
              date: "Katso tulevat päivämäärät",
              description:
                "Rento johdatus argentiinalaiseen tangoon. Täydellinen valinta, jos olet utelias ja haluat kokea ensimmäisen tuntisi ennen kurssille ilmoittautumista.",
              price: "Alkaen 15 €",
              link: "/fi/alkeiskurssit",
              button: "Katso tutustumistunnit",
            },
            {
              title: "Alkeiskurssi",
              date: "Uudet kurssit joka kuukausi",
              description:
                "Kattava alkeisohjelmamme opettaa argentiinalaisen tangon perusteet askel askeleelta lämminhenkisessä ja kannustavassa ympäristössä.",
              price: `${beginnerCourse.regularPrice} € · ennakkohinta ${beginnerCourse.earlyBirdPrice} €`,
              link: "/fi/tunnit",
              button: "Tutustu alkeiskursseihin",
            },
            {
              title: "Kuukausi-intensiivi",
              date: "Kuukausittainen intensiivi",
              description:
                "Tiivis työpaja aloittelijoille, jotka pitävät pidemmistä oppimisjaksoista tai haluavat edetä nopeammin.",
              price: "Katso tapahtuma",
              link: "/fi/tapahtumat",
              button: "Katso tulevat intensiivit",
            },
            {
              title: "Yksityistunnit",
              date: "Joustava aikataulu",
              description:
                "Opi omaan tahtiisi henkilökohtaisessa ohjauksessa. Ihanteellinen täysille aloittelijoille, pariskunnille tai kenelle tahansa, joka kaipaa yksilöllistä opetusta.",
              price: "Varaa milloin tahansa",
              link: "/fi/yksityistunnit",
              button: "Varaa yksityistunti",
            },
          ].map((item) => (
            <EditorialCard key={item.title}>
              <p className="uppercase tracking-[0.25rem] text-[1.3rem] text-muted-foreground mb-3">
                {item.date}
              </p>

              <h3 className="text-[3rem] font-semibold mb-5">{item.title}</h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
                {item.description}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-border">
                <span className="text-[2rem] font-semibold">{item.price}</span>

                <EditorialLink to={item.link}>{item.button}</EditorialLink>
              </div>
            </EditorialCard>
          ))}
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Miksi valita Tango Club Helsinki?</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Argentiinalaisen tangon oppimisessa on kyse paljon muustakin kuin
          askelten ulkoa opettelusta. Oikea oppimisympäristö ratkaisee. Tango
          Club Helsinki -studiolla keskitymme luomaan lämminhenkisen ilmapiirin,
          jossa täysikin aloittelija tuntee olonsa mukavaksi, tuetuksi ja
          inspiroituneeksi aivan ensimmäisestä tunnista lähtien.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: "👥",
              title: "Pienet ryhmät",
              description:
                "Pienemmät ryhmäkoot antavat jokaiselle oppilaalle henkilökohtaista huomiota ja palautetta koko tunnin ajan.",
            },
            {
              icon: "❤️",
              title: "Et tarvitse paria",
              description:
                "Tule yksin tai parin kanssa. Vaihdamme pareja monissa harjoituksissa, jotta kaikilla on mahdollisuus oppia ja tanssia.",
            },
            {
              icon: "🎓",
              title: "Kokenutta opetusta",
              description:
                "Yli 25 vuoden kansainvälinen opetuskokemus sekä jäsennelty ja aloittelijaystävällinen menetelmä.",
            },
            {
              icon: "🌍",
              title: "Kansainvälinen yhteisö",
              description:
                "Tapaa tanssijoita Suomesta ja ympäri maailmaa ystävällisessä, osallistavassa ja lämminhenkisessä ympäristössä.",
            },
            {
              icon: "📈",
              title: "Selkeä oppimispolku",
              description:
                "Ensimmäisestä tunnista jatkokursseille, työpajoihin, milongoihin ja festivaaleille – tiedät aina, mikä on seuraava askeleesi.",
            },
            {
              icon: "📍",
              title: "Studio Helsingin keskustassa",
              description:
                "Oma argentiinalaisen tangon studio, jossa on viikoittaisia tunteja, työpajoja ja tanssi-iltoja ympäri vuoden.",
            },
          ].map((item) => (
            <EditorialCard key={item.title}>
              <div className="text-[3.6rem] mb-6">{item.icon}</div>

              <h3 className="text-[2.6rem] font-semibold mb-5">{item.title}</h3>

              <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
                {item.description}
              </p>
            </EditorialCard>
          ))}
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Koe tunnelma</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Jokainen tangomatka alkaa ensimmäisestä askeleesta. Tutustu
          alkeistuntiemme, työpajojemme ja tanssi-iltojemme lämminhenkiseen
          tunnelmaan oppilaidemme jakamien hetkien kautta. Aivan ensimmäisestä
          syleilystä itsevarmaan tanssimiseen milongassa – sinusta tulee osa
          ystävällistä kansainvälistä yhteisöä, joka tukee edistymistäsi joka
          askeleella.
        </p>
      </Section>

      <PhotGallery
        title="Elämää Tango Club Helsinki -studiolla"
        description="Alkeistunteja, työpajoja, tanssi-iltoja ja unohtumattomia hetkiä."
        images={[
          {
            src: "/milongas/milonga1.jpg",
            alt: "Argentiinalaisen tangon alkeistunti Helsingissä",
          },
          {
            src: "/milongas/milonga2.jpg",
            alt: "Oppilaita opettelemassa argentiinalaista tangoa yhdessä",
          },
          {
            src: "/milongas/milonga4.jpg",
            alt: "Ystävällinen tunnelma tangotunnilla",
          },
          {
            src: "/milongas/milonga5.jpg",
            alt: "Argentiinalaisen tangon työpaja aloittelijoille",
          },
          {
            src: "/milongas/milonga7.jpg",
            alt: "Tanssi-ilta Tango Club Helsinki -studiolla",
          },
          {
            src: "/milongas/milonga8.jpg",
            alt: "Pareja tanssimassa argentiinalaista tangoa Helsingissä",
          },
          {
            src: "/milongas/milonga9.jpg",
            alt: "Kansainvälinen tangoyhteisö Helsingissä",
          },
          {
            src: "/milongas/milonga10.jpg",
            alt: "Oppilaita nauttimassa ensimmäisestä tangokokemuksestaan",
          },
          {
            src: "/milongas/milonga11.jpg",
            alt: "Oppilaita nauttimassa ensimmäisestä tangokokemuksestaan",
          },
        ]}
      />

      <Section className="pb-32">
        <div className="relative overflow-hidden rounded-[var(--radius)] border border-border bg-[hsl(var(--editorial-card))] px-8 py-20 md:px-20 md:py-24 text-center">
          <div className="relative z-10 mx-auto max-w-[90rem]">
            <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground mb-8">
              Tangomatkasi alkaa tästä
            </p>

            <h2 className="text-[4.2rem] md:text-[6rem] font-semibold leading-[1.08] tracking-[-0.02em] mb-8">
              Oletko valmis ottamaan
              <br />
              ensimmäisen tangoaskeleesi?
            </h2>

            <p className="mx-auto max-w-[68rem] text-[1.9rem] leading-[1.9] text-muted-foreground mb-16">
              Liity satojen oppilaiden joukkoon, jotka ovat löytäneet
              argentiinalaisen tangon kauneuden Tango Club Helsinki -studiolla.
              Valitsitpa tutustumistunnin, alkeiskurssin tai yksityistunnit,
              autamme sinua tuntemaan olosi itsevarmaksi aivan ensimmäisestä
              syleilystä lähtien.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
              <a
                href="/fi/alkeiskurssit"
                className="
            inline-flex
            items-center
            justify-center
            rounded-full
            bg-foreground
            text-background
            px-10
            py-5
            text-[1.7rem]
            font-medium
            transition-all
            duration-300
            hover:scale-[1.03]
            hover:-translate-y-1
            hover:shadow-xl
          "
              >
                Ilmoittaudu alkeiskurssille
              </a>

              <BookingButton
                service={BOOKING_SERVICES.tryOut}
                title="Varaa tutustumistunti"
                description="Täytä alla oleva lomake ja varaa paikkasi."
                className="
    inline-flex
    items-center
    justify-center
    rounded-full
    border
    border-border
    bg-transparent
    px-10
    py-5
    text-[1.7rem]
    font-medium
    transition-all
    duration-300
    hover:bg-foreground
    hover:text-background
    hover:-translate-y-1
  "
              >
                Varaa tutustumistunti
              </BookingButton>
            </div>
            <div className="grid md:grid-cols-3 gap-10 border-t border-border pt-12">
              <div>
                <p className="text-[3.4rem] font-semibold mb-2">25+</p>

                <p className="text-[1.6rem] text-muted-foreground">
                  Vuotta kansainvälistä opetusta
                </p>
              </div>

              <div>
                <p className="text-[3.4rem] font-semibold mb-2">16</p>

                <p className="text-[1.6rem] text-muted-foreground">
                  Maata, joissa olemme opettaneet
                </p>
              </div>

              <div>
                <p className="text-[3.4rem] font-semibold mb-2">★★★★★</p>

                <p className="text-[1.6rem] text-muted-foreground">
                  Oppilaiden luottamus ympäri Suomen
                </p>
              </div>
            </div>

            <p className="mt-12 text-[1.5rem] text-muted-foreground">
              ✓ Et tarvitse paria &nbsp;&nbsp;•&nbsp;&nbsp; ✓ Täysin
              aloittelijat tervetulleita &nbsp;&nbsp;•&nbsp;&nbsp; ✓ Tunnit
              englanniksi
            </p>
          </div>
        </div>
      </Section>
      <FooterFI />
    </>
  );
}
