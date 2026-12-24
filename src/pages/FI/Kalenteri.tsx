import { Link } from "react-router-dom";
import FooterFI from "@/pages/FI/FooterFI";
import HeaderFI from "@/pages/FI/HeaderFI";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import MonthSchedule from "@/components/calendar/MonthSchedule";

const linkCls =
  "font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-60";

const ohjelma = [
  {
    title: "Viikkotunnit ja kurssit",
    text: "Argentiinalaisen tangon ja neotangon tunteja aloittelijoille, jatkajille ja edistyneille sekä 8 viikon alkeiskursseja. Paria tai aiempaa kokemusta ei tarvita.",
    links: [
      { to: "/fi/tunnit", label: "Tangotunnit" },
      { to: "/fi/aloittelijat", label: "Aloita tango" },
    ],
  },
  {
    title: "Milongat",
    text: "Tanssi-iltamme vierailevien DJ:den kanssa – perinteisistä milongista neolongiin sekä erikoismilongat, kuten vuosijuhla- ja ystävänpäivämilonga.",
    links: [{ to: "/fi/milongat", label: "Milongat Helsingissä" }],
  },
  {
    title: "Työpajat ja festivaalit",
    text: "Tangoviikonloppuja kansainvälisten opettajien kanssa sekä festivaaleja, kuten Neotango Experience Helsinki.",
    links: [{ to: "/fi/tapahtumat", label: "Kaikki tapahtumat" }],
  },
  {
    title: "Yksityistunnit ja studion vuokraus",
    text: "Tarvitsetko oman ajan? Varaa yksityinen tangotunti tai vuokraa studio, kun se on vapaana.",
    links: [
      { to: "/fi/yksityistunnit", label: "Yksityistunnit" },
      { to: "/fi/studion-vuokraus", label: "Vuokraa studio" },
    ],
  },
];

const Kalenteri = () => {
  return (
    <>
      <SEO
        title="Tangokalenteri Helsinki – tunnit, milongat ja tapahtumat"
        description="Tango Club Helsingin tangon ja neotangon tunnit, kurssit, työpajat, milongat ja festivaalit yhdessä kalenterissa. Studio Pasilassa, Helsingissä."
        path="/fi/kalenteri"
      />
      <HeaderFI />

      {/* Phones show the calendar first, filling the screen. */}
      <main className="flex flex-col md:block">
        <Section className="order-2 py-20 md:order-none lg:py-32">
          <div className="w-full max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 text-[1.4rem] uppercase tracking-[0.35em] text-muted-foreground">
                Ohjelma
              </p>
              <h1 className="mb-10 font-serif text-[4.5rem] leading-[1.05] tracking-tight md:text-[6.5rem]">
                Tangokalenteri Helsinki
              </h1>
              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Kaikki Tango Club Helsingin argentiinalaisen tangon ja neotangon
                tunnit, alkeiskurssit, työpajat, milongat ja festivaalit yhdessä
                kalenterissa. Klikkaa tapahtumaa nähdäksesi ajat, hinnat ja
                lisätiedot.
              </p>
              <p className="mt-5 text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Haluatko mukaan?{" "}
                <Link to="/fi/ilmoittautuminen" className={linkCls}>
                  Ilmoittaudu tästä
                </Link>{" "}
                tai{" "}
                <Link to="/fi/tapahtumat" className={linkCls}>
                  katso kaikki tapahtumat
                </Link>
                .
              </p>
            </div>
          </div>
        </Section>

        <div className="order-1 mx-auto w-full max-w-[130rem] md:order-none md:-mt-4 md:px-8 md:pb-20 lg:-mt-16 lg:pb-32">
          <MonthSchedule language="fi" />
        </div>

        <section className="order-3 border-t border-border py-32 md:order-none md:py-40">
          <div className="mx-auto max-w-7xl px-8">
            <div className="mb-16 max-w-3xl">
              <p className="mb-6 text-[1.4rem] uppercase tracking-[0.35em] text-muted-foreground">
                KALENTERISSA
              </p>
              <h2 className="font-serif text-[4.5rem] leading-[1.05] tracking-tight md:text-[6.5rem]">
                Tangoa Helsingissä
                <br />
                ympäri vuoden
              </h2>
            </div>

            <div className="grid border-t border-border md:grid-cols-2">
              {ohjelma.map((item, i) => (
                <div
                  key={item.title}
                  className={`border-b border-border py-10 ${
                    i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"
                  }`}
                >
                  <h3 className="text-[2.6rem] font-medium leading-[1.2] md:text-[3rem]">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-[1.7rem] leading-[1.8] text-muted-foreground">
                    {item.text}
                  </p>
                  <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[1.6rem]">
                    {item.links.map((link) => (
                      <Link key={link.to} to={link.to} className={linkCls}>
                        {link.label}
                      </Link>
                    ))}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-20 max-w-3xl">
              <h2 className="font-serif text-[3.6rem] leading-[1.1] tracking-tight md:text-[4.8rem]">
                Missä olemme
              </h2>
              <p className="mt-8 text-[1.8rem] leading-[1.8] text-muted-foreground md:text-[2rem]">
                Kaikki tunnit, milongat ja työpajat pidetään Tango Club
                Helsingissä osoitteessa Kuortaneenkatu 13 B, 2. kerros, 00520
                Helsinki. Studio sijaitsee Pasilassa, ja sinne pääsee helposti
                julkisilla liikennevälineillä lyhyen kävelymatkan päästä Pasilan
                asemalta.{" "}
                <Link to="/fi/yhteystiedot" className={linkCls}>
                  Ota yhteyttä
                </Link>
                , jos sinulla on kysyttävää.
              </p>
            </div>
          </div>
        </section>
      </main>

      <FooterFI />
    </>
  );
};

export default Kalenteri;
