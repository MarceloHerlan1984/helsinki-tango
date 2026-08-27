import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

export default function Ilmoittautuminen() {
  return (
    <>
      <SEO
        title="Ilmoittautuminen | Tango Club Helsinki"
        description="Ilmoittaudu Tango Club Helsinki -studion argentiinalaisen tangon tunneille, alkeiskursseille ja työpajoille Helsingissä."
        path="/fi/ilmoittautuminen"
        noIndex
      />
      <HeaderFI />

      <Section className="py-20">
        <div className="mx-auto">
          <div className="w-full text-left mb-16">
            <AppearOnScroll delay={0}>
              <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
                Ilmoittautuminen
              </p>
            </AppearOnScroll>
            <AppearOnScroll delay={100}>
              <h1 className="text-[3.6rem] md:text-[5.6rem] font-semibold leading-[1.15] tracking-[-0.01em] max-w-[90rem]">
                Ilmoittaudu tunneillemme
              </h1>
            </AppearOnScroll>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden ">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSf8h_5qpNy9AHJL2X59vXKXdjk6E2PLhXvC_LtRkw4sTsZV9w/viewform?embedded=true"
              className="w-full h-[1100px]"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </Section>

      <FooterFI />
    </>
  );
}
