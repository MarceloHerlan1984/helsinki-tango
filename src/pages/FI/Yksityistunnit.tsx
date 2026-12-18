import AppearOnScroll from "@/components/AppearOnScroll";
import BookingButton from "@/components/BookingButton";
import FooterFI from "@/pages/FI/FooterFI";
import HeaderFI from "@/pages/FI/HeaderFI";
import PhotoGallery from "@/components/PhotGallery";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import Img from "@/components/Img";
import PrivateLessonPricing from "@/components/PrivateLessonPricing";
import { privateLessonsEN, privateLessonsFI, privateLessonsFaqJsonLd } from "@/data/privateLessons";

function Yksityistunnit() {
  return (
    <div className="min-h-screen bg-background">
      <HeaderFI />
      <SEO
        title="Argentiinalaisen tangon yksityistunnit Helsingissä"
        description="Argentiinalaisen tangon yksityistunnit Helsingissä myös aloittelijoille. Henkilökohtaista ohjausta kokeneilta kansainvälisiltä tanssinopettajilta."
        path="/fi/yksityistunnit"
        jsonLd={privateLessonsFaqJsonLd(privateLessonsFI.faqs)}
      />
      <Section className="pt-20 md:pt-32 pb-16">
        <AppearOnScroll>
          <div className="text-center">
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Tangon yksityistunnit
            </p>

            <h1 className="text-[4rem] md:text-[6.2rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-8">
              Argentiinalaisen tangon
              <br />
              yksityistunnit Helsingissä
            </h1>

            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-[85rem] mx-auto mb-12">
              Opi argentiinalaista tangoa henkilökohtaisessa ohjauksessa
              Helsingissä. Otitpa ensiaskeleitasi, valmistauduitpa häätanssiin
              tai hioitpa tekniikkaasi – jokainen tunti rakennetaan
              tavoitteidesi mukaan.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <BookingButton
                title="Varaa tangon yksityistunti"
                description="Kerro meille kokemuksestasi ja tavoitteistasi, niin suunnittelemme yhdessä juuri sinulle sopivan yksityistunnin."
                className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
              >
                Varaa yksityistunti
              </BookingButton>

              <Link
                to="/fi/yhteystiedot"
                className="inline-flex justify-center items-center text-[1.5rem] font-medium px-6 h-[48px] rounded-full border border-border hover:bg-foreground hover:text-background transition-colors"
              >
                Ota yhteyttä
              </Link>
            </div>
          </div>
        </AppearOnScroll>
      </Section>
      <PrivateLessonPricing lang="fi" />
      <Section className="pb-16">
        <AppearOnScroll>
          <div className="overflow-hidden rounded-[36px]">
            <Img
              src="/classes/g28.jpg"
              alt="Argentiinalaisen tangon yksityistunti Tango Club Helsinki -studiolla"
              className="w-full aspect-[16/9] object-cover"
              sizes="100vw"
            />
          </div>
        </AppearOnScroll>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Miksi valita argentiinalaisen tangon yksityistunti?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Argentiinalaisen tangon yksityistunnit tarjoavat oppimiskokemuksen,
            joka on räätälöity täysin sinulle. Ryhmän tahdissa etenemisen sijaan
            jokainen tunti keskittyy sinun tavoitteisiisi, jolloin kehityt
            nopeammin ja rakennat samalla itsevarmuutta ja vankkaa tekniikkaa.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Opettaja huomaa heti tavat, jotka hidastavat kehitystäsi, ja antaa
            juuri sinulle sopivia harjoituksia ryhdin, otteen, tasapainon,
            musikaalisuuden ja yhteyden parantamiseksi. Henkilökohtaisen
            palautteen ansiosta kehityt luontevasti ja tehokkaasti riippumatta
            siitä, tanssitko argentiinalaista tangoa ensimmäistä kertaa vai
            hiotko jo pitkälle edenneitä taitoja.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Yksityisopetus antaa myös täyden joustavuuden. Tunnit voivat
            keskittyä perinteiseen argentiinalaiseen tangoon, valsiin, milongaan
            tai neotangoon kiinnostuksesi mukaan. Jokainen tunti mukautetaan
            kokemukseesi, oppimistyyliisi ja omiin tavoitteisiisi.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Tango Club Helsinki -studiolla tavoitteenamme ei ole vain opettaa
            askelkuvioita, vaan auttaa sinua kasvamaan itsevarmaksi
            seuratanssijaksi, joka nauttii musiikista, kommunikoi luontevasti
            tanssiparin kanssa ja tuntee olonsa mukavaksi tanssilattialla missä
            päin maailmaa tahansa.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Kenelle yksityistunnit sopivat?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Argentiinalaisen tangon yksityistunnit sopivat kaikentasoisille
            tanssijoille – ensimmäisiä askeleitaan ottavista aloittelijoista
            kokeneisiin tanssijoihin, jotka haluavat hioa tekniikkaansa ja
            musiikin tulkintaa. Jokainen tunti mukautetaan tavoitteisiisi, joten
            voit oppia omaan tahtiisi rentoutuneessa ja kannustavassa
            ilmapiirissä.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Vasta-alkajat
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Jos et ole koskaan tanssinut argentiinalaista tangoa,
                yksityistunti on paras tapa aloittaa. Opit ryhdin, kävelyn,
                otteen ja yhteyden perusteet ilman painetta pysyä ryhmän mukana.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">Pariskunnat</h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Moni pariskunta nauttii yhteisestä harrastuksesta.
                Yksityistunnit ovat myös erinomainen tapa valmistautua
                itsevarmasti ja tyylikkäästi häätanssiin, hääpäivään tai muuhun
                erityiseen tilaisuuteen.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Milongoissa kävijät
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Kehitä lattiatajua, musikaalisuutta, tilankäyttöä ja yhteyttä
                tanssipariin, jotta olosi on mukava milongoissa ja
                tangotapahtumissa niin Suomessa kuin maailmallakin.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Edistyneet tanssijat
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Hio vaativaa tekniikkaa, paranna kehonhallintaa, syvennä
                improvisaatiota ja kasvata ymmärrystäsi argentiinalaisen tangon
                musikaalisuudesta henkilökohtaisen ohjauksen avulla.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Festivaaleihin ja esityksiin valmistautuminen
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Valmistaudutpa tangofestivaaleille, näytöstanssiin tai
                esiintymiseen, yksityisohjaus auttaa hiomaan tekniikkaa,
                itsevarmuutta ja lavakarismaa juuri sinun tavoitteesi
                mukaisesti.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Mitä yksityistunnilla voi oppia?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-10">
            Jokainen yksityistunti mukautetaan kokemukseesi ja omiin
            tavoitteisiisi. Osa oppilaista haluaa oppia argentiinalaisen tangon
            perusteet, kun taas toiset keskittyvät hiomaan tekniikkaa tai
            valmistautuvat milongoihin, esityksiin tai festivaaleille. Laadimme
            yhdessä henkilökohtaisen oppimissuunnitelman, jonka avulla kehityt
            tehokkaasti ja nautit matkan jokaisesta askeleesta.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Kävelytekniikka ja ryhti
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Rakenna vahva perusta tasapainon, ryhdin, akselin, painonsiirron
                ja tyylikkään kävelyn kautta – ne ovat aidon argentiinalaisen
                tangon tärkeimmät elementit.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Ote ja yhteys tanssipariin
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Opi kommunikoimaan tanssiparisi kanssa luontevasti kehon
                tuntemuksen, ajoituksen ja yhteyden avulla – ilman voimaa tai
                ulkoa opeteltuja liikkeitä.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Musikaalisuus ja tulkinta
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Opi tunnistamaan fraseeraus, rytmi ja orkesterin sävyt, jotta
                tanssisi heijastaa musiikin luonnetta eikä vain seuraa
                askelkuvioita.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Seuratanssi ja lattiataju
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Kehitä tilankäyttöä, lattiatajua ja improvisaatiota, jotta voit
                tanssia itsevarmasti myös täysissä milongoissa muita pareja
                kunnioittaen.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Milonga, vals ja neotango
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Laajenna osaamistasi opettelemalla milongan rytmiä, tangovalsin
                soljuvaa tyylikkyyttä tai modernin neotangon ja vaihtoehtoisen
                musiikin luovia mahdollisuuksia.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Vaativa tekniikka
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Kokeneet tanssijat voivat työstää pivotteja, giroja, sacadoja,
                boleoja, volcadoja, colgadoja ja adornoja sekä musiikillista
                ilmaisua ja niitä hienovaraisia yksityiskohtia, jotka tekevät
                hyvästä tanssista poikkeuksellista.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Opi kansainvälisten tangonopettajien ohjauksessa
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki -studion yksityistunneista vastaavat kokeneet
            kansainväliset argentiinalaisen tangon ammattilaiset, jotka
            yhdistävät aidon tangoperinteen nykyaikaiseen ja oppilaslähtöiseen
            opetustapaan. Jokainen tunti auttaa sinua ymmärtämään paitsi sen,
            miten liike tehdään, myös sen, miksi se toimii ja miten sen voi
            mukauttaa luontevasti eri tanssipareihin ja musiikkityyleihin.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Buenos Airesista kotoisin oleva Alejandro Herlan on opettanut,
            esiintynyt ja toiminut DJ:nä festivaaleilla, workshopeissa ja
            tangotapahtumissa ympäri Eurooppaa. Hänen tunneillaan painottuvat
            musikaalisuus, yhteys, improvisaatio ja argentiinalaisen tangon
            sosiaalinen luonne – tavoitteena itsevarma tanssija, ei ulkoa
            opeteltujen kuvioiden toistaja.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Anna Koroleva-Herlan täydentää tätä lähestymistapaa
            asiantuntemuksellaan kehontuntemuksesta, ryhdistä, tasapainosta,
            naisten tekniikasta ja liikkeen laadusta. Tango Barre -harjoittelun
            ensimmäisenä Suomeen tuoneena hän yhdistää tangotekniikan
            toiminnalliseen liikkeeseen ja auttaa oppilaita kehittämään
            tyylikkyyttä, vakautta ja itsevarmuutta tanssilattialla.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Yhdessä he luovat lämminhenkisen oppimisympäristön, jossa
            kaikenikäiset ja -tasoiset tanssijat saavat henkilökohtaista
            ohjausta, käytännönläheistä palautetta ja tukea, jonka turvin on ilo
            tanssia aitoa argentiinalaista tangoa niin Helsingissä kuin maailman
            tangotapahtumissakin.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Miksi oppilaat valitsevat yksityisohjauksen
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-10">
            Jokaisella tanssijalla on omat tavoitteensa, oppimistyylinsä ja
            taustansa. Yksityisohjauksessa jokainen tunti voidaan räätälöidä
            täysin sinulle, jolloin kehityt tehokkaasti ja nautit samalla
            oppimisesta. Halusitpa valmistautua ensimmäiseen milongaasi,
            parantaa tekniikkaasi tai yksinkertaisesti tuntea olosi varmemmaksi
            tanssiessasi, yksityistunnit ovat joustava ja erittäin tehokas tapa
            saavuttaa tavoitteesi.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Opi omaan tahtiisi
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Ryhmän tahdissa ei tarvitse pysyä. Jokainen tunti etenee sinun
                rytmissäsi, joten ehdit sisäistää jokaisen asian kunnolla ennen
                seuraavaan siirtymistä.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Saat palautteen heti
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Pienet muutokset ryhdissä, tasapainossa, otteessa tai
                ajoituksessa voivat muuttaa paljon. Yksityisohjauksessa saat
                jatkuvaa palautetta, jonka ansiosta kehityt selvästi nopeammin.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Joustava sisältö
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Keskity juuri siihen, mitä haluat oppia: perinteiseen
                argentiinalaiseen tangoon, milongaan, valsiin, neotangoon,
                musikaalisuuteen tai vaativaan improvisaatioon.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Kasvata itsevarmuutta
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Moni oppilas ottaa yksityistunteja ennen ensimmäistä milongaa,
                tangofestivaalimatkaa tai säännöllisille ryhmätunneille
                liittymistä. Henkilökohtainen ohjaus auttaa tuntemaan olon
                mukavaksi ja varmaksi tanssilattialla.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Omat tavoitteet
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Valmistaudutpa häätanssiin, esitykseen tai kilpailuun tai
                tanssitpa pelkästä ilosta, jokainen tunti rakennetaan sinun
                tavoitteidesi ympärille.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <>
          <PhotoGallery
            title="Tangon yksityistunnit Helsingissä"
            description="Välähdyksiä argentiinalaisen tangon yksityistunneista Tango Club Helsinki -studiolla."
            images={[
              {
                src: "/classes/g28.jpg",
                alt: "Argentiinalaisen tangon yksityistunti Helsingissä",
              },
              {
                src: "/classes/g25.jpg",
                alt: "Pariskunta tangon yksityistunnilla",
              },
              {
                src: "/classes/g20.jpg",
                alt: "Argentiinalaisen tangon ohjausta Tango Club Helsinki -studiolla",
              },

              {
                src: "/classes/g4.jpg",
                alt: "Argentiinalaisen tangon opettelua yksityisopettajan kanssa",
              },
              {
                src: "/classes/g7.jpg",
                alt: "Tangon yksityistunti aloittelijoille",
              },

              {
                src: "/classes/g14.jpg",
                alt: "Tangon harjoittelua yksityistunnilla Helsingissä",
              },
            ]}
          />

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
            <Link
              to="/fi/galleria"
              className="
          inline-flex items-center justify-center
          w-full sm:w-auto
          text-[1.6rem]
          font-medium
          px-8 md:px-12
          h-[56px]
          rounded-full
          border border-foreground
          text-foreground
          hover:bg-foreground
          hover:text-background
          transition-colors
        "
            >
              Katso koko galleria
            </Link>

            <BookingButton
              title="Varaa tangon yksityistunti"
              description="Kerro tavoitteistasi, niin järjestämme sinulle juuri sopivan yksityistunnin."
              className="h-[56px] px-8 md:px-12"
            >
              Varaa yksityistunti
            </BookingButton>
          </div>
        </>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Mitä ensimmäisellä yksityistunnilla tapahtuu?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Ensimmäinen yksityistunti on suunniteltu niin, että olosi on mukava
            ja varma heti alusta alkaen. Suorittamisen paineita ei ole, eikä
            aiempaa tanssitaustaa tarvita. Aloitamme keskustelemalla
            tavoitteistasi, aiemmasta kokemuksestasi ja siitä, mitä haluaisit
            argentiinalaiselta tangolta.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tasostasi riippuen tunti voi sisältää ryhtiä, tasapainoa, kävelyä,
            otetta, yhteyttä, musikaalisuutta ja yksinkertaisia
            seuratanssiharjoituksia. Kokeneemmat tanssijat voivat keskittyä
            tiettyihin teknisiin haasteisiin, improvisaatioon, lattiatajuun,
            vaativiin liikkeisiin tai musiikin tulkintaan.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Jokainen tunti on täysin henkilökohtainen. Osa oppilaista tulee
            yksin, osa tanssiparin kanssa. Laadimme yhdessä oppimissuunnitelman,
            joka vastaa tavoitteitasi ja antaa sinun kehittyä luontevasti
            nauttien samalla argentiinalaisen tangon kauneudesta.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Studiomme sijaitsee Helsingissä, ja siellä vallitsee rauhallinen ja
            lämminhenkinen tunnelma, jossa voit keskittyä oppimiseen ilman
            häiriöitä. Onpa tavoitteesi tanssia milongoissa, valmistautua
            erityiseen tilaisuuteen tai vain löytää uusi harrastus, autamme
            sinua pääsemään alkuun.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Miksi opiskella argentiinalaista tangoa Tango Club Helsinki
            -studiolla?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki on yksi Suomen johtavista argentiinalaisen
            tangon keskuksista, ja se toivottaa tervetulleiksi tanssijoita
            Helsingistä, muualta Suomesta ja ympäri maailmaa.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Argentiinalaisessa tangossa on kyse muustakin kuin askelista:
            vuorovaikutuksesta, musikaalisuudesta ja ilosta jakaa tanssi toisen
            ihmisen kanssa.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Se näkyy jokaisella yksityistunnilla, jolla tekniikka yhdistyy
            taitoihin, joita voit käyttää heti tanssilattialla.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Opettajamme ovat kokeneita kansainvälisiä ammattilaisia, ja tukenasi
            on tangoyhteisö, joka kantaa pitkään ensimmäisen tunnin jälkeenkin.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Argentiinalaisen tangon yksityistuntien hyödyt
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Argentiinalainen tango kehittää kehontuntemusta, musikaalisuutta ja
            vuorovaikutustaitoja ja on samalla mukava tapa pitää itsensä
            liikkeessä.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Parempi tasapaino ja koordinaatio
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Tango kehittää ryhtiä, koordinaatiota ja kehonhallintaa
                luonnollisen liikkeen kautta – ei toistuvien harjoitteiden
                avulla.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Lisää itsevarmuutta
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Tekniikan kehittyessä olosi on rennompi ja varmempi sekä
                tanssilattialla että sosiaalisissa tilanteissa.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Musikaalisuuden kehittyminen
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Opi kuulemaan musiikin rytmi, fraseeraus ja ilmaisu, jolloin
                liikkeen ja äänen välille syntyy syvempi yhteys.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Pysyt liikkeessä
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Tanssi on mukava tapa liikkua: se parantaa liikkuvuutta,
                notkeutta ja kestävyyttä kuormittamatta kehoa liikaa.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Uusia ihmisiä
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Argentiinalainen tango on seuratanssi, jota tanssitaan ympäri
                maailmaa. Yksityistunnit antavat valmiudet lähteä milongoihin ja
                festivaaleille niin Suomessa kuin ulkomaillakin.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Yksityistunnit vai ryhmätunnit?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Sekä yksityis- että ryhmätunnit ovat hyviä tapoja oppia
            argentiinalaista tangoa, ja moni oppilas yhdistää ne. Paras
            vaihtoehto riippuu tavoitteistasi, aiemmasta kokemuksestasi ja
            oppimistyylistäsi.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Yksityistunnit tarjoavat täysin henkilökohtaista ohjausta. Tunnin
            jokainen minuutti käytetään sinun kehitykseesi, joten edistyt
            nopeammin, voit kysyä vapaasti ja keskittyä juuri niihin asioihin,
            jotka ovat sinulle tärkeimpiä. Ne sopivat erinomaisesti
            aloittelijoille, jotka kaipaavat yksilöllistä huomiota, häätanssiin
            valmistautuville pareille, tekniikkaansa hioville kokeneille
            tanssijoille ja kaikille, joilla on selkeät omat tavoitteet.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Ryhmätunnit taas tarjoavat toisenlaisen kokemuksen. Niillä tapaat
            uusia ihmisiä, tanssit eri parien kanssa ja pääset osaksi Helsingin
            kasvavaa argentiinalaisen tangon yhteisöä. Vaihtuvien parien kanssa
            tanssiminen kehittää myös mukautumiskykyä, musikaalisuutta ja
            seuratanssitaitoja.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Monet oppilaistamme aloittavat yksityistunneilla kasvattaakseen
            itsevarmuutta ja rakentaakseen vankan teknisen perustan, ennen kuin
            siirtyvät säännöllisille ryhmätunneille ja tanssitapahtumiin. Tämä
            yhdistelmä tuo nopeimman kehityksen ja antaa nauttia
            argentiinalaisesta tangosta kaikin puolin.
          </p>
        </div>
      </Section>
      <Section className="py-20 md:py-32">
        <AppearOnScroll>
          <div className="text-center">
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Varaa ensimmäinen tuntisi
            </p>

            <h2 className="text-[3.2rem] md:text-[5.4rem] font-semibold leading-[1.1] tracking-[-0.02em] mb-8">
              Aloita tangomatkasi
              <br />
              jo tänään
            </h2>

            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-[90rem] mx-auto mb-12">
              Otitpa aivan ensimmäisiä askeleitasi, haluatpa kehittyä
              milongoissa, valmistaudutpa häätanssiin tai hiotpa vaativaa
              tekniikkaa, argentiinalaisen tangon yksityistuntimme rakennetaan
              sinun tavoitteidesi mukaan. Tule mukaan Tango Club Helsinkiin ja
              huomaa, miten henkilökohtainen ohjaus kasvattaa varmuutta,
              musikaalisuutta ja yhteyttä tanssipariin.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <BookingButton
                title="Varaa tangon yksityistunti"
                description="Kerro kokemuksestasi, tavoitteistasi ja sopivista ajankohdista, niin suunnittelemme yhdessä juuri sinulle sopivan yksityistunnin."
                className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
              >
                Varaa yksityistunti
              </BookingButton>

              <Link
                to="/fi/yhteystiedot"
                className="inline-flex items-center justify-center h-[48px] px-6 rounded-full border border-border text-[1.5rem] font-medium hover:bg-foreground hover:text-background transition-colors"
              >
                Ota yhteyttä
              </Link>
            </div>
          </div>
        </AppearOnScroll>
      </Section>
      <FooterFI />
    </div>
  );
}

export default Yksityistunnit;
