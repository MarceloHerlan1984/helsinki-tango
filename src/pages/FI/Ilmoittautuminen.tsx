import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import BookingButton from "@/components/BookingButton";
import FeaturedBeginnerCourse from "@/components/FeaturedBeginnerCourse";
import WeeklySchedule from "@/components/WeeklySchedule";
import EditorialLink from "@/components/editorial/EditorialLink";
import { BOOKING_SERVICES } from "@/config/booking";
import { weeklyClasses } from "@/data/classesFI";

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

      <Section className="pt-20">
        <div className="w-full">
          <div className="w-full text-left">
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
            <p className="mt-6 text-[1.8rem] leading-[1.8] text-muted-foreground">
              Valitse tunti ja paina Ilmoittaudu. Et tarvitse omaa paria.
            </p>
          </div>

        </div>
      </Section>

      <FeaturedBeginnerCourse locale="fi" compact />

      <Section>
        <h2 className="w-full pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]">
          Viikkotunnit
        </h2>
        <WeeklySchedule classes={weeklyClasses} registerLabel="Ilmoittaudu" />
      </Section>

      <Section>
        <div className="w-full text-left">
          <h2 className="text-[2.8rem] font-semibold leading-[1.2] mb-8">
            Etkö ole vielä varma?
          </h2>
          <div className="flex flex-wrap items-center gap-8">
            <BookingButton service={BOOKING_SERVICES.tryOut}>
              Varaa tutustumistunti
            </BookingButton>
            <EditorialLink to="/fi/yksityistunnit">Yksityistunnit</EditorialLink>
            <EditorialLink to="/fi/tapahtumat">Työpajat ja tapahtumat</EditorialLink>
          </div>
        </div>
      </Section>

      <FooterFI />
    </>
  );
}
