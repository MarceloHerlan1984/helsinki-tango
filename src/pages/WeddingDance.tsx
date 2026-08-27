import AppearOnScroll from "@/components/AppearOnScroll";
import BookingButton from "@/components/BookingButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Section from "@/components/Section";
import { BOOKING_SERVICES } from "@/config/booking";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { weddingFaq } from "@/data/wedding";
import SEO from "@/components/SEO";
import Img from "@/components/Img";

function WeddingDance() {
  return (
    <>
      <SEO
        title="Wedding Dance Lessons Helsinki | First Dance Choreography for Couples"
        description="Wedding dance lessons in Helsinki for couples. Learn your first dance with custom choreography. No experience needed. Book private lessons."
        path="/wedding-dance-helsinki"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id":
              "https://www.tangoclubhelsinki.com/wedding-dance-helsinki#service",

            name: "Wedding Dance Lessons in Helsinki",

            serviceType: "Wedding Dance Lessons",

            description:
              "Private wedding dance lessons in Helsinki for couples preparing their first dance. Personalized choreography for any song and any dance style. No previous dance experience required.",

            url: "https://www.tangoclubhelsinki.com/wedding-dance-helsinki",

            areaServed: {
              "@type": "City",
              name: "Helsinki",
            },

            provider: {
              "@type": "DanceSchool",
              "@id": "https://www.tangoclubhelsinki.com/#dance-school",
              name: "Tango Club Helsinki",
              url: "https://www.tangoclubhelsinki.com",
            },

            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
              priceCurrency: "EUR",
              url: "https://www.tangoclubhelsinki.com/wedding-dance-helsinki",
            },

            image: "https://www.tangoclubhelsinki.com/og-image.jpg",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "@id":
              "https://www.tangoclubhelsinki.com/wedding-dance-helsinki#breadcrumb",

            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.tangoclubhelsinki.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Wedding Dance Lessons",
                item: "https://www.tangoclubhelsinki.com/wedding-dance-helsinki",
              },
            ],
          },
        ]}
      />
      <Header />
      <Section className="pt-24 md:pt-32">
        <div className="max-w-6xl">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground">
              First Dance
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="mt-6 max-w-5xl text-[5rem] md:text-[8rem] lg:text-[10rem] font-semibold leading-[0.95] tracking-[-0.04em]">
              Wedding Dance
              <br />
              Lessons
              <br />
              in Helsinki
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="mt-12 max-w-3xl text-[2rem] leading-[1.8] text-muted-foreground">
              Your first dance is one of the most beautiful moments of your
              wedding day. We'll help you create a dance that feels elegant,
              natural and uniquely yours—so when the music begins, you can
              simply enjoy each other.
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="mt-12">
              <BookingButton service={BOOKING_SERVICES.wedding}>
                Book Your First Lesson
              </BookingButton>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="pt-8">
        <AppearOnScroll>
          <Img
            src="/wedding/w1.jpg"
            alt="Bride and groom dancing their first dance"
            className="w-full rounded-[var(--radius)] object-cover"
            sizes="100vw"
          />
        </AppearOnScroll>
      </Section>
      <Section className="py-24 md:py-32">
        <div className="grid gap-20 lg:grid-cols-[1fr_1fr] lg:items-start">
          <AppearOnScroll>
            <>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Your Story
              </p>

              <h2 className="text-[4rem] md:text-[6rem] lg:text-[7rem] font-semibold leading-[0.95] tracking-[-0.03em]">
                Every Love
                <br />
                Story Is
                <br />
                Different.
              </h2>
            </>
          </AppearOnScroll>

          <AppearOnScroll delay={150}>
            <div className="max-w-xl">
              <p className="text-[2.2rem] leading-[1.6]">
                Every wedding dance should be just as unique as the couple
                dancing it.
              </p>

              <p className="mt-8 text-[1.8rem] leading-[1.9] text-muted-foreground">
                We don't teach the same choreography to every couple. Instead,
                we create a personalised first dance that reflects your
                personalities, your favourite music and the atmosphere you want
                to create on your wedding day.
              </p>

              <p className="mt-6 text-[1.8rem] leading-[1.9] text-muted-foreground">
                Whether you've never danced before or already have experience,
                we'll guide you step by step, helping you feel relaxed,
                connected and confident from the first lesson to your first
                dance.
              </p>

              <div className="mt-12 space-y-4 text-[1.7rem]">
                <div>✓ Personalised choreography</div>
                <div>✓ No previous dance experience required</div>
                <div>✓ Your favourite music</div>
                <div>✓ Private lessons at your own pace</div>
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="py-24 md:py-32">
        <AppearOnScroll>
          <>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Designed For You
            </p>

            <h2 className="max-w-5xl text-[4rem] md:text-[6rem] lg:text-[7rem] font-semibold leading-[0.95] tracking-[-0.03em]">
              No Dance
              <br />
              Experience?
              <br />
              Perfect.
            </h2>
          </>
        </AppearOnScroll>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <AppearOnScroll delay={0}>
            <div className="rounded-[var(--radius)] border p-10 h-full">
              <h3 className="text-[2.2rem] font-medium">Complete Beginners</h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Most couples have never taken a dance lesson before. We'll guide
                you step by step in a relaxed and enjoyable way.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <>
              <div className="rounded-[var(--radius)] border p-10 h-full">
                <h3 className="text-[2.2rem] font-medium">
                  Your Favourite Song
                </h3>

                <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                  Whether it's a romantic classic or something completely
                  unique, we'll create choreography that fits your music
                  perfectly.
                </p>
              </div>
            </>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="rounded-[var(--radius)] border p-10 h-full">
              <h3 className="text-[2.2rem] font-medium">At Your Own Pace</h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Lessons are scheduled around your availability, making wedding
                preparation simple and stress-free.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="rounded-[var(--radius)] border p-10 h-full">
              <h3 className="text-[2.2rem] font-medium">Feel Confident</h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                Our goal isn't perfection—it's helping you feel relaxed,
                connected and confident when your first dance begins.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="py-24 md:py-32">
        <AppearOnScroll>
          <>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              How It Works
            </p>

            <h2 className="text-[4rem] md:text-[6rem] lg:text-[8rem] font-semibold leading-[0.95] tracking-[-0.03em]">
              Three Simple
              <br />
              Steps
            </h2>

            <p className="mt-8 max-w-3xl text-[1.8rem] leading-[1.8] text-muted-foreground">
              Preparing your first dance should be exciting, not stressful. From
              your first lesson to your wedding day, we'll guide you through
              every step of the journey.
            </p>
          </>
        </AppearOnScroll>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          <AppearOnScroll delay={0}>
            <div className="h-full rounded-[var(--radius)] border p-10">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground">
                01
              </p>

              <h3 className="mt-6 text-[2.6rem] font-medium">Meet & Plan</h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                We get to know you as a couple, discuss your wedding plans,
                choose your music and create a vision for your first dance.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <div className="h-full rounded-[var(--radius)] border p-10">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground">
                02
              </p>

              <h3 className="mt-6 text-[2.6rem] font-medium">
                Learn Your Dance
              </h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                We create choreography especially for you and teach it step by
                step in private lessons designed around your experience and
                schedule.
              </p>
            </div>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="h-full rounded-[var(--radius)] border p-10">
              <p className="text-[1.4rem] uppercase tracking-[0.25rem] text-muted-foreground">
                03
              </p>

              <h3 className="mt-6 text-[2.6rem] font-medium">
                Enjoy the Moment
              </h3>

              <p className="mt-6 text-[1.7rem] leading-[1.8] text-muted-foreground">
                When your wedding day arrives, you'll be able to relax, enjoy
                the music and share a beautiful first dance with complete
                confidence.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="py-24 md:py-32">
        <div className="mb-20">
          <AppearOnScroll>
            <>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Love in Motion
              </p>

              <h2 className="text-[4rem] md:text-[6rem] lg:text-[7rem] font-semibold leading-[0.95] tracking-[-0.03em]">
                Every Picture
                <br />
                Tells a Story.
              </h2>

              <p className="mt-8 max-w-3xl text-[1.8rem] leading-[1.8] text-muted-foreground">
                Every wedding is unique. Every first dance becomes a memory that
                lasts forever.
              </p>
            </>
          </AppearOnScroll>
        </div>

        <div className="grid grid-cols-12 gap-5">
          <AppearOnScroll className="col-span-12">
            <Img
              loading="lazy"
              src="/wedding/wed8.jpeg"
              alt="Bride and groom sharing their first dance"
              className="w-full aspect-[16/9] rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={100} className="col-span-12 md:col-span-6">
            <Img
              loading="lazy"
              src="/wedding/wed3.jpg"
              alt="Bride and groom dancing together"
              className="w-full aspect-[4/5] rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={200} className="col-span-12 md:col-span-6">
            <Img
              loading="lazy"
              src="/wedding/wed4.jpg"
              alt="Romantic first dance"
              className="w-full aspect-[4/5] rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={300} className="col-span-12 md:col-span-4">
            <Img
              loading="lazy"
              src="/wedding/wed5.jpg"
              alt="Wedding dance embrace"
              className="w-full aspect-square rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={400} className="col-span-12 md:col-span-4">
            <Img
              loading="lazy"
              src="/wedding/wed6.jpeg"
              alt="Bride smiling during first dance"
              className="w-full aspect-square rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>

          <AppearOnScroll delay={500} className="col-span-12 md:col-span-4">
            <Img
              loading="lazy"
              src="/wedding/wed7.jpeg"
              alt="Elegant wedding dance"
              className="w-full aspect-square rounded-[var(--radius)] object-cover"
              sizes="100vw"
            />
          </AppearOnScroll>
        </div>
      </Section>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <Section>
          <div className="text-center w-full max-w-[80rem] mx-auto">
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
              Questions About Your Wedding Dance?
            </h2>

            <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
              Find answers to the most common questions about wedding dance
              lessons, first dance choreography, lesson packages, choosing your
              song, and how we help couples prepare for their special day.
            </p>
          </div>
        </Section>

        {/* FAQ Accordion */}
        <Section>
          <div className="max-w-[80rem] w-full mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {weddingFaq.map((faq, index) => (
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
              Still have questions?
            </h3>
            <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
              We're happy to help! Send us a message by email or reach out on
              Instagram, Facebook, or TikTok. We'll get back to you as soon as
              possible.
            </p>

            <div className="mt-12">
              <BookingButton service={BOOKING_SERVICES.wedding}>
                Book Your First Lesson
              </BookingButton>
            </div>
          </div>
        </Section>
      </div>

      <Footer />
    </>
  );
}

export default WeddingDance;
