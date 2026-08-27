import { useState } from "react";
import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import BookingButton from "@/components/BookingButton";
import { Link } from "react-router-dom";

const services = [
  {
    id: "wedding",
    title: "Häätanssin koreografia",
    link: "/fi/haatanssi",
    description:
      "Luokaa unohtumaton ensitanssi koreografialla, joka rakennetaan teidän musiikkinne ja tarinanne ympärille.",
    image: "/classes/g25.jpg",
  },
  {
    id: "corporate",
    title: "Yritystilaisuudet",
    link: "/fi/yritystilaisuudet",
    description:
      "Vuorovaikutteisia tangoelämyksiä yrityksille, konferensseihin ja tiimipäiviin.",
    image: "/classes/g23.jpg",
  },
  {
    id: "private",
    title: "Yksityistunnit",
    link: "/fi/yksityistunnit",
    description:
      "Henkilökohtaista ohjausta omien tavoitteidesi mukaan – olitpa aloittelija tai kokenut tanssija.",
    image: "/classes/g28.jpg",
  },
  {
    id: "group",
    title: "Ryhmätunnit",
    link: "/fi/tunnit",
    description:
      "Opi ja kehity yhdessä ystävällisessä ja sosiaalisessa ympäristössä. Ryhmätuntimme sopivat kaikille tasoille ja auttavat sinua kasvattamaan itsevarmuutta, kehittämään tekniikkaasi ja nauttimaan tanssimisesta eri parien kanssa.",
    image: "/classes/g20.jpg",
  },
];

const faqs = [
  {
    question: "Tarvitsenko aiempaa tanssikokemusta?",
    answer:
      "Et. Suurin osa palveluistamme sopii myös täysin aloittelijoille. Varaatpa yksityistunteja, ryhmätunteja tai häätanssin ohjausta, jokainen tunti mukautetaan kokemukseesi ja tavoitteisiisi.",
  },
  {
    question: "Tarvitsenko tanssiparin?",
    answer:
      "Et. Moni oppilaistamme tulee mukaan ilman paria. Yksityistunteja järjestetään sekä yksin että pareittain, ja ryhmätunneilla pääset tanssimaan eri parien kanssa.",
  },
  {
    question: "Kuinka pitkä yksityistunti on?",
    answer:
      "Yksityistunti kestää yleensä 60 minuuttia, mutta pidempiä tunteja voidaan sopia tavoitteidesi ja aikataulusi mukaan.",
  },
  {
    question: "Voitteko tehdä häätanssin koreografian aloittelijoille?",
    answer:
      "Kyllä. Useimmilla hääpareilla on vain vähän tai ei lainkaan tanssikokemusta. Teemme koreografian, joka sopii musiikkiinne, persoonaanne ja siihen aikaan, joka teillä on käytettävissä ennen häitä.",
  },
  {
    question: "Tarjoatteko tangoesityksiä tilaisuuksiin?",
    answer:
      "Kyllä. Tango Club Helsinki tarjoaa ammattitason argentiinalaisen tangon esityksiä häihin, yritystilaisuuksiin, yksityisjuhliin ja kulttuuritapahtumiin.",
  },
  {
    question: "Voivatko yritykset varata tangotyöpajoja?",
    answer:
      "Ehdottomasti. Yritystangoelämyksemme sopivat konferensseihin, tiimipäiviin, asiakastilaisuuksiin ja yritysjuhliin. Aiempaa tanssikokemusta ei tarvita.",
  },
  {
    question: "Missä tunnit pidetään?",
    answer:
      "Tunnit pidetään yleensä Tango Club Helsinki -studiolla Vallilassa, Helsingissä. Pyynnöstä tulemme myös muihin tiloihin työpajoja, esityksiä ja yksityistilaisuuksia varten.",
  },
  {
    question: "Voinko varata tunteja pariskuntana?",
    answer:
      "Kyllä. Pariskunnat valitsevat usein yksityistunnit kehittääkseen yhteistä tanssiaan, valmistautuakseen häihin tai yksinkertaisesti nauttiakseen argentiinalaisen tangon oppimisesta omaan tahtiinsa.",
  },
  {
    question: "Mitä tangotyylejä opetatte?",
    answer:
      "Opetamme perinteistä argentiinalaista tangoa, milongaa, valssia, Neotangoa ja Tango Barrea palvelun ja oppilaan tavoitteiden mukaan.",
  },
  {
    question: "Miten varaan tangopalvelun?",
    answer:
      "Ota yhteyttä Tango Club Helsinki -studioon verkkosivujemme kautta. Autamme sinua valitsemaan sopivimman palvelun, vastaamme kysymyksiisi ja sovimme sinulle sopivan ajankohdan.",
  },
];

export default function Palvelut() {
  const [active, setActive] = useState(0);

  return (
    <>
      <HeaderFI />

      <div className="min-h-screen bg-background">
        <SEO
          title="Tangopalvelut Helsingissä | Häätanssi ja yritystilaisuudet"
          description="Yksityisiä argentiinalaisen tangon tunteja Helsingissä, häiden ensitanssin koreografioita ja yritystangoelämyksiä Tango Club Helsinki -studiolta."
          path="/fi/palvelut"
        />

        <Section className="pt-20 md:pt-28">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Palvelut
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="  text-[3.8rem] md:text-[6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-20 max-w-[90rem]">
              Tangoelämyksiä jokaiseen tilaisuuteen
              <span className=" ml-2 w-3 h-3 bg-red-500 rounded-full translate-y-1"></span>
            </h1>
          </AppearOnScroll>
          <AppearOnScroll delay={200}>
            <p className="text-[1.9rem] leading-[1.8] text-muted-foreground max-w-[90rem] mb-20">
              Tango Club Helsinki tarjoaa laajan valikoiman argentiinalaisen
              tangon palveluita Helsingissä: yksityistunteja, häätanssin
              koreografioita, yritystilaisuuksia, ryhmätunteja ja
              henkilökohtaista ohjausta kaikentasoisille tanssijoille.
            </p>
          </AppearOnScroll>
          {/* Desktop */}
          <div className="hidden lg:flex w-full h-[70vh] rounded-[36px] overflow-hidden">
            {services.map((service, index) => (
              <div
                key={service.id}
                onMouseEnter={() => setActive(index)}
                className={`
        relative
        basis-0
        min-w-0
        overflow-hidden
        cursor-pointer
        transition-all
        duration-700
        ease-[cubic-bezier(.22,1,.36,1)]
        ${active === index ? "flex-[5]" : "flex-1"}
      `}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                  <h2
                    className={`font-semibold transition-all duration-500 ${
                      active === index
                        ? "text-[3.6rem]"
                        : "text-[2.2rem] rotate-[-90deg] origin-bottom-left absolute bottom-12 left-14 whitespace-nowrap"
                    }`}
                  >
                    {service.title}
                  </h2>
                  {active === index && (
                    <div className="mt-6 animate-in fade-in duration-500">
                      <p className="max-w-[42rem] text-[1.7rem] leading-[1.7] text-white/85 mb-8">
                        {service.description}
                      </p>

                      <div className="flex gap-4">
                        <BookingButton
                          title="Varaa tangopalvelu"
                          description="Kerro mitä etsit, niin suosittelemme sinulle parhaan vaihtoehdon."
                          className="text-[1.6rem] bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
                        >
                          Varaa nyt
                        </BookingButton>

                        <Link
                          to={service.link}
                          className="inline-flex items-center justify-center text-[1.5rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                        >
                          Lisätietoja
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile */}
          <div className="lg:hidden space-y-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="overflow-hidden rounded-[28px] border border-border"
              >
                <img
                  loading="lazy"
                  src={service.image}
                  alt={service.title}
                  className="aspect-[4/3] w-full object-cover"
                />

                <div className="p-8">
                  <h2 className="text-[2.8rem] font-semibold mb-4">
                    {service.title}
                  </h2>

                  <p className="text-[1.7rem] leading-[1.7] text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <BookingButton
                      title="Varaa tangopalvelu"
                      description="Kerro mitä etsit, niin suosittelemme sinulle parhaan vaihtoehdon."
                      className="w-full sm:w-auto text-[1.6rem] bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
                    >
                      Varaa nyt
                    </BookingButton>

                    <Link
                      to={service.link}
                      className="inline-flex justify-center items-center w-full sm:w-auto text-[1.5rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                    >
                      Lisätietoja
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Section className="pt-20 md:pt-32">
            <AppearOnScroll>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Miksi valita meidät
              </p>
            </AppearOnScroll>

            <AppearOnScroll delay={100}>
              <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-12">
                Enemmän kuin tangotunteja
              </h2>
            </AppearOnScroll>

            <AppearOnScroll delay={200}>
              <div className="grid lg:grid-cols-2 gap-16 text-[1.8rem] leading-[1.85] text-muted-foreground">
                <div className="space-y-8">
                  <p>
                    Tango Club Helsinki tarjoaa laajan valikoiman
                    argentiinalaisen tangon palveluita tanssijoille,
                    pariskunnille, yrityksille ja organisaatioille. Otatpa
                    ensimmäisiä tangoaskeleitasi, valmistaudutpa häihin,
                    järjestätpä yritystilaisuutta tai etsitpä henkilökohtaista
                    ohjausta, kokeneet opettajamme rakentavat elämyksen juuri
                    sinun tavoitteidesi pohjalta.
                  </p>

                  <p>
                    Jokaisessa tunnissa ja tilaisuudessa yhdistyvät aito
                    argentiinalainen tango, ammattitaitoinen opetus ja
                    lämminhenkinen ilmapiiri, jossa oppiminen, luovuus ja yhteys
                    syntyvät luonnollisesti.
                  </p>
                </div>

                <div className="space-y-8">
                  <p>
                    Helsingissä sijaitseva tanssistudiomme toivottaa
                    tervetulleiksi sekä aloittelijat että kokeneet tanssijat.
                    Säännöllisten tuntien lisäksi järjestämme ympäri vuoden
                    yksityistunteja, työpajoja, esityksiä ja erityistapahtumia,
                    jotka auttavat ihmisiä löytämään argentiinalaisen tangon
                    kauneuden ja sosiaalisen hengen.
                  </p>

                  <p>
                    Oli syysi tanssia mikä tahansa, tavoitteemme on luoda
                    nautinnollinen kokemus, joka jättää sinut itsevarmaksi,
                    inspiroituneeksi ja yhteyteen musiikin ja liikkeen kanssa.
                  </p>
                </div>
              </div>
            </AppearOnScroll>
          </Section>
        </Section>
        <Section className="pt-20 md:pt-32">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Palvelumme
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-16">
              Ammattitason argentiinalaisen tangon palvelut
            </h2>
          </AppearOnScroll>

          <div className="space-y-20">
            <AppearOnScroll delay={200}>
              <div>
                <h3 className="text-[2.6rem] md:text-[3.4rem] font-semibold mb-6">
                  Yksityistunnit
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Yksityistunnit tarjoavat henkilökohtaista ohjausta, joka
                  mukautuu kokemukseesi, tavoitteisiisi ja tapaasi oppia. Olitpa
                  täysin uusi argentiinalaisen tangon parissa tai tanssinut jo
                  vuosia, jokainen tunti keskittyy juuri niihin asioihin, joita
                  haluat kehittää. Aiheita voivat olla ryhti, syleily,
                  kävelytekniikka, musiikillisuus, yhteys, improvisaatio,
                  tanssilattialla liikkuminen ja sosiaalinen tanssi.
                  Henkilökohtainen ohjaus on yksi tehokkaimmista tavoista
                  kehittyä, sillä saat välitöntä palautetta kokeneelta
                  opettajalta.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={300}>
              <div>
                <h3 className="text-[2.6rem] md:text-[3.4rem] font-semibold mb-6">
                  Häätanssin koreografia
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Ensitanssin tulisi tuntua luonnolliselta, elegantilta ja
                  nautinnolliselta. Teemme häätanssin koreografioita, jotka
                  sopivat valitsemaanne musiikkiin, kokemukseenne ja
                  persoonaanne. Halusittepa yksinkertaisen ja romanttisen
                  tanssin tai näyttävämmän esityksen, ohjaamme teitä askel
                  askeleelta, jotta voitte tuntea olonne rennoksi ja
                  itsevarmaksi suurena päivänänne.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={400}>
              <div>
                <h3 className="text-[2.6rem] md:text-[3.4rem] font-semibold mb-6">
                  Yritystangotilaisuudet
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Argentiinalainen tango tarjoaa ainutlaatuisen ja
                  mukaansatempaavan elämyksen yrityksille, konferensseihin ja
                  tiimipäiviin. Vuorovaikutteiset työpajat, esitykset ja
                  sosiaalinen tanssi kannustavat viestintään, yhteistyöhön ja
                  luovuuteen rennossa ilmapiirissä. Jokainen tilaisuus
                  räätälöidään organisaationne koon, tavoitteiden ja aikataulun
                  mukaan.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={500}>
              <div>
                <h3 className="text-[2.6rem] md:text-[3.4rem] font-semibold mb-6">
                  Tangon ryhmätunnit
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Viikoittaiset ryhmätuntimme tarjoavat lämminhenkisen
                  ympäristön, jossa tanssijat oppivat yhdessä ja kehittävät
                  tekniikkaa, musiikillisuutta ja itsevarmuutta. Tunteja on eri
                  kokemustasoille, ja ne kannustavat tanssimaan eri parien
                  kanssa, mikä auttaa tuntemaan olon mukavaksi ja mukautumaan
                  sosiaalisella tanssilattialla.
                </p>
              </div>
            </AppearOnScroll>
          </div>
        </Section>
        <Section className="pt-20 md:pt-32">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Miksi Tango Club Helsinki
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-16">
              Henkilökohtainen ote jokaiseen tangoelämykseen
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
              <div className="space-y-8">
                <div>
                  <h3 className="text-[2.4rem] font-semibold mb-4">
                    Kansainvälistä kokemusta
                  </h3>

                  <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                    Opettajamme ovat työskennelleet tanssijoiden kanssa monista
                    eri maista ja yhdistävät perinteisen argentiinalaisen
                    tangon, nykyaikaiset opetusmenetelmät ja vuosien
                    kansainvälisen kokemuksen.
                  </p>
                </div>

                <div>
                  <h3 className="text-[2.4rem] font-semibold mb-4">
                    Yksilöllistä oppimista
                  </h3>

                  <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                    Jokainen oppii eri tavalla. Mukautamme opetuksemme
                    tavoitteisiisi: halusitpa kehittää tekniikkaa, valmistautua
                    erityiseen tilaisuuteen tai yksinkertaisesti nauttia
                    sosiaalisesta tanssista itsevarmasti.
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-[2.4rem] font-semibold mb-4">
                    Lämminhenkinen yhteisö
                  </h3>

                  <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                    Tango Club Helsinki on enemmän kuin tanssikoulu. Se on
                    paikka, jossa ihmiset tapaavat, oppivat, harjoittelevat ja
                    nauttivat argentiinalaisesta tangosta ystävällisessä ja
                    kannustavassa ilmapiirissä.
                  </p>
                </div>

                <div>
                  <h3 className="text-[2.4rem] font-semibold mb-4">
                    Joustavat palvelut
                  </h3>

                  <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                    Yksityistunneista ja häätansseista yritystilaisuuksiin ja
                    viikoittaisiin tunteihin – palvelumme voidaan räätälöidä
                    yksittäisille tanssijoille, pariskunnille, ryhmille ja
                    kaikenkokoisille organisaatioille.
                  </p>
                </div>
              </div>
            </div>
          </AppearOnScroll>
        </Section>
        <Section className="pt-20 md:pt-32">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Usein kysyttyä
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-16">
              Usein kysytyt kysymykset
            </h2>
          </AppearOnScroll>

          <div className="space-y-12">
            <AppearOnScroll delay={200}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Tarvitsenko aiempaa tanssikokemusta?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Et. Suurin osa palveluistamme sopii myös täysin
                  aloittelijoille. Varaatpa yksityistunteja, ryhmätunteja tai
                  häätanssin ohjausta, mukautamme jokaisen tunnin kokemukseesi
                  ja autamme sinua etenemään sinulle sopivaan tahtiin.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={250}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Tarvitsenko tanssiparin?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Et. Moni oppilaistamme tulee mukaan ilman paria.
                  Yksityistunteja järjestetään sekä yksin että pareittain, ja
                  ryhmätunneilla pääset tanssimaan eri parien kanssa tunnin
                  aikana.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={300}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Voitteko tehdä koreografian häihimme?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Kyllä. Teemme yksilöllisiä häätansseja lempimusiikkinne,
                  käytettävissä olevan harjoitteluajan ja aiemman
                  tanssikokemuksenne pohjalta. Tavoitteena on tehdä
                  ensitanssistanne nautinnollinen, elegantti ja ikimuistoinen.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={350}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Sopivatko yritystangotilaisuudet kaikille?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Ehdottomasti. Yritystyöpajat on suunniteltu osallistujille,
                  joilla ei ole tanssitaustaa. Toiminta keskittyy viestintään,
                  yhteistyöhön ja yhteisiin kokemuksiin ennemmin kuin tekniseen
                  tanssitaitoon.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={400}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Missä tunnit pidetään?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Useimmat tunnit pidetään Tango Club Helsinki -studiolla,
                  omassa tanssistudiossamme Helsingissä. Järjestämme
                  tarvittaessa myös työpajoja, esityksiä ja yritystilaisuuksia
                  muissa tiloissa.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={450}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Miten varaan palvelun?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Ota yhteyttä Tango Club Helsinki -studioon verkkosivujemme
                  kautta. Keskustelemme tavoitteistasi, suosittelemme sopivinta
                  palvelua ja autamme sopimaan sinulle sopivan ajankohdan.
                </p>
              </div>
            </AppearOnScroll>
          </div>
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
        <Section className="pt-20 md:pt-32">
          <AppearOnScroll>
            <div className="max-w-[110rem] mx-auto text-center">
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Aloita tangomatkasi
              </p>

              <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-8">
                Oletko valmis kokemaan
                <br />
                argentiinalaisen tangon?
              </h2>

              <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-[80rem] mx-auto mb-12">
                Etsitpä yksityistunteja, ryhmätunteja, häätanssin koreografiaa
                tai ikimuistoista yritystilaisuutta, Tango Club Helsinki on
                täällä auttamassa. Liity yhteen Suomen aktiivisimmista
                argentiinalaisen tangon yhteisöistä ja löydä tanssimisen ilo
                kokeneiden kansainvälisten opettajien kanssa.
              </p>

              <div className="flex flex-wrap justify-center gap-5">
                <BookingButton
                  title="Varaa tangopalvelu"
                  description="Kerro mitä etsit, niin suosittelemme sinulle parhaan vaihtoehdon."
                  className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
                >
                  Varaa palvelu
                </BookingButton>

                <a
                  href="/fi/yhteystiedot"
                  className="inline-flex justify-center items-center text-[1.5rem] font-medium px-6 h-[48px] rounded-full border border-border hover:bg-foreground hover:text-background transition-colors"
                >
                  Ota yhteyttä
                </a>
              </div>
            </div>
          </AppearOnScroll>
        </Section>
        <FooterFI />
      </div>
    </>
  );
}
