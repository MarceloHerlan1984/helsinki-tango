import AppearOnScroll from "@/components/AppearOnScroll";
import BookingButton from "@/components/BookingButton";
import Section from "@/components/Section";
import {
  privateLessonPackages,
  privateLessonSingle,
  privateLessonsEN,
  privateLessonsFI,
} from "@/data/privateLessons";

interface Props {
  lang: "en" | "fi";
}

const PrivateLessonPricing = ({ lang }: Props) => {
  const t = lang === "fi" ? privateLessonsFI : privateLessonsEN;
  const money = (n: number) => (lang === "fi" ? `${n} €` : `€${n}`);

  return (
    <>
      <Section className="py-16">
        <AppearOnScroll>
          <div>
            <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-4 text-center">
              {t.heading}
            </h2>
            <p className="text-[1.8rem] leading-[1.8] text-muted-foreground text-center mb-12">
              {t.intro}
            </p>

            <div className="grid gap-6 md:grid-cols-4">
              <div className="rounded-2xl border border-border p-8 text-center">
                <h3 className="text-[2.2rem] font-semibold mb-2">
                  {t.singleLabel}
                </h3>
                <p className="text-[3.6rem] font-semibold mb-2">
                  {money(privateLessonSingle)}
                </p>
                <p className="text-[1.6rem] text-muted-foreground">
                  {t.singleNote}
                </p>
              </div>

              {privateLessonPackages.map((p) => (
                <div
                  key={p.lessons}
                  className="rounded-2xl border border-border p-8 text-center"
                >
                  <h3 className="text-[2.2rem] font-semibold mb-2">
                    {t.packageLabel(p.lessons)}
                  </h3>
                  <p className="text-[3.6rem] font-semibold mb-2">
                    {money(p.price)}
                  </p>
                  <p className="text-[1.6rem] text-muted-foreground">
                    {t.perLesson(p)}
                  </p>
                  <p className="text-[1.6rem] text-muted-foreground">
                    {t.valid(p.validMonths)}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-12">
              <BookingButton
                title={t.ctaTitle}
                description={t.ctaDescription}
                className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
              >
                {t.cta}
              </BookingButton>
            </div>
          </div>
        </AppearOnScroll>
      </Section>

      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            {t.faqHeading}
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {t.faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="cursor-pointer list-none text-[2rem] font-medium">
                  {faq.question}
                </summary>
                <p className="mt-4 text-[1.8rem] leading-[1.8] text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
};

export default PrivateLessonPricing;
