import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
const teacher1 = "/team/ale6.jpg";
const teacher2 = "/classes/ale2.jpg";
const teacher3 = "/team/ale7.jpg";
const teacher4 = "/classes/ale4.jpg";
const anna = "/team/anna-noutere.jpeg";
const anna2 = "/classes/hanna.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Img from "@/components/Img";
const TietoaMeista = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Tietoa meistä — Tango Club Helsinki | Argentiinalainen tango Helsingissä"
        description="Anna Noutere perusti Tango Club Helsinki -studion vuonna 2018. Tutustu argentiinalaisen tangon ja neotangon opettajiimme Helsingissä."
        path="/fi/tietoa-meista"
      />
      <HeaderFI />

      <Section>
        <div className="py-40">
          <AppearOnScroll>
            <p className="text-[1.3rem] uppercase tracking-[0.3rem] text-muted-foreground mb-5">
              Tietoa meistä
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] sm:text-[4.8rem] md:text-[6.5rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-8">
              Tietoa Tango Club Helsinki -studiosta
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground">
              Tango Club Helsinki on Helsingissä toimiva kansainvälinen
              argentiinalaisen tangon koulu. Vuonna 2018 perustettu yhteisömme
              yhdistää aidon argentiinalaisen tangon, modernin neotangon ja
              avoimen, lämminhenkisen yhteisön, jossa kaiken tasoiset tanssijat
              voivat oppia, kohdata muita ja kehittyä tunneilla, työpajoissa,
              milongoissa, yksityistunneilla ja kansainvälisissä tapahtumissa.
            </p>
          </AppearOnScroll>
        </div>
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <AppearOnScroll>
              <p className="text-[1.3rem] md:text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-4 md:mb-6">
                Tutustu perustajaan
              </p>
            </AppearOnScroll>
            <AppearOnScroll delay={100}>
              <h2 className="text-[2.8rem] sm:text-[3.4rem] md:text-[5rem] font-semibold leading-tight mb-6 md:mb-10">
                Anna Noutere
              </h2>
            </AppearOnScroll>
            <AppearOnScroll delay={200}>
              <div className="space-y-6 text-[1.6rem] md:text-[1.8rem] leading-8 md:leading-[1.85] text-muted-foreground">
                <p>
                  Anna Noutere perusti Tango Club Helsinki -studion vuonna 2018
                  selkeän vision pohjalta: luoda lämminhenkinen paikka, jossa
                  ihmiset voivat kokea argentiinalaisen tangon avoimessa,
                  rennossa ja kaikkia kunnioittavassa ilmapiirissä.
                </p>

                <p>
                  Hänen tavoitteenaan ei koskaan ollut pelkästään opettaa
                  tanssiaskeleita. Sen sijaan hän halusi rakentaa yhteisön,
                  jossa yhteys, uteliaisuus ja kunnioitus ovat aina tärkeämpiä
                  kuin suorittaminen.
                </p>

                <p>
                  Hänen johdollaan Tango Club Helsinki on tullut tunnetuksi
                  lämpimästä ilmapiiristään, korkeatasoisista kansainvälisesti
                  arvostettujen opettajien työpajoista sekä tapahtumista, joissa
                  sekä kokeneet tanssijat että täydet aloittelijat tuntevat
                  olevansa yhtä tervetulleita.
                </p>
              </div>
            </AppearOnScroll>{" "}
            {/* Mobile Scroll Hint */}
            <div className="flex justify-center mt-10 md:hidden animate-bounce">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 text-muted-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
          <AppearOnScroll>
            <div className="aspect-[4/5] overflow-hidden rounded-[32px] bg-muted">
              <Img
                src={anna}
                alt="Anna Noutere"
                className="w-full h-full object-cover"
                sizes="100vw"
              />
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <Section className="pt-20 md:pt-40">
        <div className="max-w-[120rem] mx-auto">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Argentiinalaisen tangon opettaja
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[2.6rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] max-w-4xl mb-20">
              Alejandro Herlan
            </h2>
          </AppearOnScroll>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-start">
            {/* Text */}
            <AppearOnScroll delay={200}>
              <div className="space-y-8 text-[1.8rem] leading-[1.8] text-muted-foreground">
                <p>
                  Buenos Airesista, Argentiinasta lähtöisin oleva Alejandro
                  Herlan on Helsingissä toimiva kansainvälisesti kokenut
                  argentiinalaisen tangon opettaja, DJ ja tapahtumajärjestäjä.
                  Hän on opettanut työpajoissa, festivaaleilla ja
                  yksityistunneilla 16 maassa sekä jakanut argentiinalaisen
                  tangon aitoa kulttuuria tanssijoille ympäri Eurooppaa.
                </p>

                <p>
                  Hänen opetuksessaan perinteisen argentiinalaisen tangon
                  eleganssi yhdistyy modernin neotangon luovuuteen. Jokaisella
                  tunnilla keskitytään syleilyyn, kävelyyn, musikaalisuuteen,
                  kehotietoisuuteen ja aitoon yhteyteen, jotta tanssijat voivat
                  rakentaa vahvan teknisen perustan ja samalla nauttia tangon
                  sosiaalisesta luonteesta.
                </p>

                <p>
                  Uransa aikana Alejandro on opettanut muun muassa Oslossa,
                  Tukholmassa, Tallinnassa, Varsovassa, Nizzassa ja Kiovassa
                  sekä esiintynyt ja toiminut DJ:nä kansainvälisillä
                  festivaaleilla yhdessä tangomaailman arvostetuimpien nimien
                  kanssa.
                </p>

                <p>
                  Yhtenä Suomen aktiivisimmista neotango-DJ:istä hän luo
                  musiikillisia matkoja, joissa yhdistyvät modernit
                  tango-orkesterit, elektroninen tango ja huolella valittu
                  vaihtoehtoinen musiikki. Hän mukauttaa musiikin aina
                  tanssijoiden energiaan ja tilan tunnelmaan.
                </p>
                <p>
                  Nykyään hän opettaa viikoittaisia tunteja ja työpajoja, antaa
                  yksityistunteja ja osallistuu kansainvälisille festivaaleille
                  sekä auttaa Tango Club Helsinki -studion kautta kasvattamaan
                  yhtä Suomen aktiivisimmista argentiinalaisen tangon ja
                  neotangon yhteisöistä.
                </p>
              </div>
            </AppearOnScroll>

            {/* Photos */}
            <AppearOnScroll delay={300}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-muted">
                  <Img
                    loading="lazy"
                    src={teacher1}
                    alt="Alejandro Herlan opettamassa argentiinalaista tangoa Helsingissä"
                    className="w-full h-full object-cover"
                    sizes="100vw"
                  />
                </div>

                <div className="aspect-square overflow-hidden rounded-[28px] bg-muted mt-16">
                  <Img
                    loading="lazy"
                    src={teacher2}
                    alt="Alejandro Herlan opettamassa argentiinalaista tangoa Helsingissä"
                    className="w-full h-full object-cover"
                    sizes="100vw"
                  />
                </div>

                <div className="aspect-square overflow-hidden rounded-[28px] bg-muted -mt-10">
                  <Img
                    loading="lazy"
                    src={teacher3}
                    alt="Alejandro Herlan opettamassa argentiinalaista tangoa Helsingissä"
                    className="w-full h-full object-cover"
                    sizes="100vw"
                  />
                </div>

                <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-muted">
                  <Img
                    loading="lazy"
                    src={teacher4}
                    alt="Alejandro Herlan opettamassa argentiinalaista tangoa Helsingissä"
                    className="w-full h-full object-cover"
                    sizes="100vw"
                  />
                </div>
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </Section>

      <Section className="pt-20 md:pt-40">
        <div className="max-w-[120rem] mx-auto">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Tango Barre -konseptin perustaja Helsingissä
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[2.8rem] sm:text-[3.4rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-12 md:mb-20">
              Anna Koroleva De Herlan
            </h2>
          </AppearOnScroll>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-start">
            {/* Photo */}
            <AppearOnScroll>
              <div className="aspect-[4/5] overflow-hidden rounded-[32px] bg-muted">
                <Img
                  loading="lazy"
                  src={anna2}
                  alt="Anna Koroleva De Herlan opettamassa argentiinalaista tangoa Helsingissä"
                  className="w-full h-full object-cover"
                  sizes="100vw"
                />
              </div>
            </AppearOnScroll>

            {/* Text */}
            <AppearOnScroll delay={200}>
              <div className="space-y-6 text-[1.6rem] md:text-[1.8rem] leading-8 md:leading-[1.8] text-muted-foreground">
                <p>
                  Ukrainasta lähtöisin oleva ja nykyään Helsingissä asuva Anna
                  Koroleva De Herlan on Tango Barre Finlandin perustaja sekä
                  kansainvälinen argentiinalaisen tangon opettaja, esiintyjä ja
                  DJ. Hänen opetuksessaan yhdistyvät eleganssi, tekniikka,
                  luovuus ja kehotietoisuus, jotka auttavat tanssijoita
                  kehittämään sekä itsevarmuutta että omaa ilmaisuaan.
                </p>

                <p>
                  Hänet tunnetaan erityisesti adornos-tekniikan, naisellisen
                  tekniikan ja tyylittelyn asiantuntijana. Hän ohjaa tanssijoita
                  liikkumaan tarkasti, tasapainoisesti ja musikaalisesti
                  säilyttäen samalla yhteyden tanssipariin.
                </p>

                <p>
                  Tango Barre yhdistää argentiinalaisen tangon ryhdin,
                  koordinaation ja kehotietoisuuden voimaan, liikkuvuuteen ja
                  toiminnalliseen harjoitteluun. Tunnit sopivat sekä
                  tanssijoille että täydellisille aloittelijoille, eikä aiempaa
                  tanssikokemusta tarvita.
                </p>

                <p>
                  Kansainvälisenä tango-DJ:nä Anna on esiintynyt festivaaleilla
                  ja milongoissa ympäri Eurooppaa. Hän luo huolella kuratoituja
                  musiikillisia kokonaisuuksia, jotka mukautuvat tanssijoihin ja
                  jokaisen tapahtuman tunnelmaan.
                </p>

                <p>
                  Hän on myös opettanut työpajoissa ja esiintynyt festivaaleilla
                  ja kansainvälisissä tapahtumissa Ruotsissa, Virossa,
                  Ranskassa, Turkissa ja Argentiinassa sekä jakanut intohimonsa
                  argentiinalaiseen tangoon kaiken tasoisille tanssijoille.
                </p>
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </Section>
      <Section className="pt-20 md:pt-40">
        <div className="">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Filosofiamme
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[2.8rem] sm:text-[3.6rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-12">
              Enemmän kuin vain tangotunteja
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className=" space-y-8 text-[1.7rem] md:text-[1.9rem] leading-[1.9] text-muted-foreground">
              <p>
                Tango Club Helsinki -studiolla uskomme, että argentiinalainen
                tango on paljon enemmän kuin kuvioiden oppimista tai askelten
                ulkoa opettelua. Se on sosiaalinen tanssi, joka perustuu
                yhteyteen, musikaalisuuteen, kommunikaatioon ja iloon, jonka
                jokainen tanssi toisen ihmisen kanssa tuo.
              </p>

              <p>
                Tuntimme on suunniteltu kaiken tasoisille tanssijoille aina
                ensimmäisiä askeliaan ottavista täydellisistä aloittelijoista
                kokeneisiin tanssijoihin, jotka haluavat hioa tekniikkaansa,
                kehittää musiikin tulkintaa ja löytää uusia tapoja ilmaista
                itseään argentiinalaisen tangon ja neotangon kautta.
              </p>

              <p>
                Jokaisella tunnilla yhdistyvät vahva tekninen perusta ja rento,
                lämminhenkinen ilmapiiri, jossa oppilaita kannustetaan etenemään
                omaan tahtiinsa. Uskomme, että itsevarmuus kasvaa
                luonnollisesti, kun ihminen tuntee olonsa mukavaksi, tuetuksi ja
                inspiroituneeksi.
              </p>

              <p>
                Viikoittaisten tuntien lisäksi Tango Club Helsinki järjestää
                työpajoja, milongoja, neolongoja, yksityistunteja ja
                kansainvälisiä tapahtumia, jotka tuovat yhteen tanssijoita,
                opettajia ja DJ:itä Suomesta ja ympäri maailmaa. Tavoitteenamme
                ei ole luoda vain parempia tanssijoita, vaan elävä yhteisö,
                jossa ystävyys, luovuus ja yhteinen intohimo argentiinalaiseen
                tangoon kasvavat jatkuvasti.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="py-20 md:py-32">
        <div className=" mx-auto text-center">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Liity yhteisöömme
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] sm:text-[4rem] md:text-[6rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-10">
              Koe argentiinalaisen tangon
              <br />
              henki Helsingissä
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className=" mx-auto text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground mb-14">
              Otatpa vasta ensimmäisiä tangoaskeliasi tai haluat syventää
              tekniikkaasi, Tango Club Helsinki tarjoaa lämminhenkisen yhteisön,
              kokeneet opettajat ja inspiroivia tapahtumia ympäri vuoden. Liity
              säännöllisille tunneillemme, yksityistunneille, työpajoihin ja
              milongoihin ja löydä, miksi tanssijat Suomesta ja ympäri maailmaa
              valitsevat Tango Club Helsinki -studion.
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/fi/tunnit">
                <Button
                  size="lg"
                  className="min-w-[220px] bg-foreground text-background hover:bg-foreground/90"
                >
                  Tutustu tunteihin
                </Button>
              </Link>

              <Link to="/fi/yhteystiedot">
                <Button size="lg" variant="outline" className="min-w-[220px]">
                  Ota yhteyttä
                </Button>
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <FooterFI />
    </div>
  );
};

export default TietoaMeista;
