import { useEffect } from "react";
import { BOOKING_SERVICES } from "@/config/booking";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { pricing, weeklyClasses } from "@/data/classes";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import FAQ from "./FAQ";
import {
  Carousel,
  CarouselNext,
  CarouselPrevious,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote, Star } from "lucide-react";
import CTA from "@/components/CTA";
import EditorialCard from "@/components/editorial/EditorialCard";
import { beginnerFaq, beginnerOptions } from "@/data/beginner";
import EditorialLink from "@/components/editorial/EditorialLink";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PhotGallery from "@/components/PhotGallery";
import BookingButton from "@/components/BookingButton";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";

const beginnersJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Beginner Argentine Tango Classes in Helsinki",
  description:
    "Beginner Argentine Tango classes in Helsinki for complete beginners. Learn the fundamentals of tango through try out classes, structured courses, intensive workshops and private lessons.",
  provider: {
    "@type": "Organization",
    name: "Tango Club Helsinki",
    url: "https://www.tangoclubhelsinki.com",
  },
  areaServed: "Helsinki, Finland",
  inLanguage: "en",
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
        title="Beginner Argentine Tango Classes in Helsinki | Tango Club Helsinki"
        description="Start Argentine Tango in Helsinki with beginner courses, Try Out classes,monthly intensives and private lessons. No partner or previous experience required."
        path="/beginners"
        jsonLd={beginnersJsonLd}
      />
      {/* Hero */}
      <Header />
      <Section className="pt-20 md:pt-28">
        <div className="w-full max-w-[100rem]">
          <AppearOnScroll delay={0}>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-8">
              Argentine Tango · Beginners · Helsinki
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[4rem] md:text-[5.8rem] font-semibold leading-[1.08] tracking-[-0.02em] mb-10">
              Learn Argentine Tango from Scratch in Helsinki
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className=" text-[2rem] leading-[1.9] text-muted-foreground">
              Thinking about trying Argentine Tango for the first time? You're
              in the right place. At Tango Club Helsinki, we make learning easy,
              welcoming and enjoyable for complete beginners. Whether you're
              looking for a new hobby, a creative challenge or a way to meet new
              people, our beginner programs will guide you step by step from
              your very first embrace.
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="flex flex-wrap gap-8 mt-12 text-[1.6rem] text-muted-foreground">
              <span>✓ No partner required</span>
              <span>✓ No previous experience</span>
              <span>✓ Classes in English</span>
              <span>✓ Friendly international community</span>
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      {/* Hero Image */}
      <Section>
        <AppearOnScroll className="w-full mt-4">
          <img
            src="/classes/g40.jpg"
            alt="Beginners learning Argentine Tango at Tango Club Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16 / 9" }}
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Everyone Starts as a Beginner</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Walking into your first Argentine Tango class can feel exciting, but
          also a little intimidating. Many people believe they need rhythm,
          previous dance experience or even a partner before they can start. In
          reality, none of those things are necessary. Every experienced tango
          dancer once stood exactly where you are now, taking their very first
          steps.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          At Tango Club Helsinki, our beginner classes are designed specifically
          for people who have never danced Argentine Tango before. We teach at a
          relaxed pace, focusing on the foundations that make tango feel natural
          and enjoyable. Instead of memorising complicated figures, you'll learn
          how to walk with confidence, connect with another person and
          understand the music one step at a time.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          There is no pressure to perform and no expectation that you'll get
          everything right immediately. Learning tango is a journey, and every
          class is an opportunity to discover something new while enjoying the
          process. Many of our students arrive simply looking for a new hobby
          and leave having found a welcoming international community where
          learning, music and friendship come together.
        </p>
      </Section>
      <Section>
        <h2 className={sectionTitle}>What Makes Argentine Tango So Special?</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Argentine Tango is unlike any other dance. Rather than following fixed
          choreographies, every dance is created in the moment through
          improvisation, musicality and connection. Each embrace becomes a
          silent conversation where two people interpret the music together,
          making every tango completely unique.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Born in Buenos Aires more than a century ago, Argentine Tango has
          evolved into a worldwide social dance enjoyed by people of all ages
          and backgrounds. Today, millions of dancers meet every week in tango
          clubs, festivals and milongas across the globe, sharing music, culture
          and human connection through dance.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          One of the most beautiful aspects of Argentine Tango is that it
          doesn't require athletic ability or previous dance experience. The
          focus is not on performing impressive movements, but on developing
          balance, posture, communication and the ability to listen—to your
          partner and to the music. As your confidence grows, so does your
          freedom to improvise naturally.
        </p>

        <br />

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
          Every lesson builds practical skills that stay with you for years. You
          learn to move comfortably with another person, understand the
          structure of tango music and enjoy social dancing in a relaxed
          atmosphere. For many people, tango becomes much more than a hobby—it
          becomes a lifelong passion and a gateway to an international
          community.
        </p>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4">
          <img
            src="/classes/g14.jpg"
            alt="Beginners learning Argentine Tango at Tango Club Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16 / 9" }}
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <h2 className={sectionTitle}>
          Why Thousands of People Choose Argentine Tango
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mt-10">
          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              Genuine Human Connection
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Tango is danced together, creating a unique connection through
              movement, trust and communication.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              A Complete Mental Workout
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Improve concentration, memory and coordination while learning
              something creative and enjoyable.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              An International Community
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Tango connects people all over the world. Dance in Helsinki today
              and in Buenos Aires, Berlin or Tokyo tomorrow.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">Beautiful Music</h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Discover the timeless orchestras of the Golden Age alongside
              modern interpretations and contemporary tango.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">
              Suitable for Everyone
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              No matter your age or previous experience, Argentine Tango can be
              learned step by step at your own pace.
            </p>
          </div>

          <div>
            <h3 className="text-[2.2rem] font-medium mb-3">A Skill for Life</h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Unlike many hobbies, tango is something you can continue enjoying
              for decades while constantly discovering new possibilities.
            </p>
          </div>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Find the Perfect Way to Start</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Everyone begins their tango journey differently. Some people prefer
          trying a single class before committing to a course, while others
          enjoy learning intensively over a weekend or receiving individual
          guidance through private lessons. Whatever your learning style, you'll
          find a beginner-friendly option at Tango Club Helsinki.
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
          What Should You Expect from Your First Class?
        </h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Starting something new can feel intimidating, but your first Argentine
          Tango class is designed to be relaxed, welcoming and enjoyable. There
          is no pressure to perform, no choreography to memorise and no
          expectation that you'll already know how to dance. We simply help you
          discover the fundamentals step by step.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              step: "01",
              title: "Meet Your Teacher",
              description:
                "We'll welcome you to the studio, introduce the class and explain how everything works before the lesson begins.",
            },
            {
              step: "02",
              title: "Learn the Fundamentals",
              description:
                "You'll discover posture, balance, walking and the embrace, the essential foundations of Argentine Tango.",
            },
            {
              step: "03",
              title: "Dance with Confidence",
              description:
                "Throughout the lesson you'll practise simple exercises designed to help you feel comfortable and connected.",
            },
            {
              step: "04",
              title: "Enjoy the Experience",
              description:
                "By the end of your first class you'll already understand why millions of people around the world love Argentine Tango.",
            },
          ].map((item) => (
            <EditorialCard key={item.step}>
              <p className="text-[1.4rem] tracking-[0.25rem] uppercase text-muted-foreground mb-4">
                Step {item.step}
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
          <img
            src="/classes/g2.jpg"
            alt="Beginners learning Argentine Tango at Tango Club Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16 / 9" }}
          />
        </AppearOnScroll>
      </Section>
      {/* Hero Section */}
      <Section>
        <div className="text-center w-full max-w-[80rem] mx-auto">
          <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
            Questions Before Your First Class?
          </h2>
          <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
            Find answers to the most common questions about our tango classes,
            beginner courses, private lessons, milongas, and how to get started
            at Tango Club Helsinki.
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
            Still have questions?
          </h3>
          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
            We're happy to help! Send us a message by email or reach out on
            Instagram, Facebook, or TikTok. We'll get back to you as soon as
            possible.
          </p>

          <a
            href="/contact"
            className="inline-block  px-8 py-3 text-[1.6rem] font-medium bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
          >
            Contact Us
          </a>
        </div>
      </Section>

      <Section>
        <h2 className={sectionTitle}>Argentine Tango vs Finnish Tango</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Although they share the word <strong>"tango"</strong>, Argentine Tango
          and Finnish Tango are two distinct dance traditions with different
          histories, music and styles of movement. Both are beautiful social
          dances, but they offer very different experiences on the dance floor.
        </p>

        <div className="overflow-hidden rounded-[var(--radius)] border border-border">
          <table className="w-full text-left">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                <th className="p-6 text-[1.7rem] font-semibold">Feature</th>
                <th className="p-6 text-[1.7rem] font-semibold">
                  Argentine Tango
                </th>
                <th className="p-6 text-[1.7rem] font-semibold">
                  Finnish Tango
                </th>
              </tr>
            </thead>

            <tbody className="text-[1.7rem]">
              <tr className="border-b border-border">
                <td className="p-6 font-medium">Origin</td>
                <td className="p-6 text-muted-foreground">
                  Buenos Aires & Montevideo
                </td>
                <td className="p-6 text-muted-foreground">Finland</td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Music</td>
                <td className="p-6 text-muted-foreground">
                  Traditional tango orchestras, vals and milonga, as well as
                  modern tango music
                </td>
                <td className="p-6 text-muted-foreground">
                  Finnish tango with its own Nordic musical tradition
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Style</td>
                <td className="p-6 text-muted-foreground">
                  Improvised partner dance
                </td>
                <td className="p-6 text-muted-foreground">
                  More structured social dance
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Embrace</td>
                <td className="p-6 text-muted-foreground">
                  Close or open embrace depending on the dance
                </td>
                <td className="p-6 text-muted-foreground">
                  Usually danced in a close ballroom-style hold
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Movement</td>
                <td className="p-6 text-muted-foreground">
                  Circular, improvised and adaptable to any dance floor
                </td>
                <td className="p-6 text-muted-foreground">
                  Smooth, flowing and progressive movement
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Social Events</td>
                <td className="p-6 text-muted-foreground">
                  Milongas and international tango festivals
                </td>
                <td className="p-6 text-muted-foreground">
                  Finnish dance pavilions and traditional dance evenings
                </td>
              </tr>

              <tr>
                <td className="p-6 font-medium">Focus</td>
                <td className="p-6 text-muted-foreground">
                  Connection, musicality and improvisation
                </td>
                <td className="p-6 text-muted-foreground">
                  Elegant movement and traditional Finnish tango culture
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-16 space-y-8">
          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Argentine Tango and Finnish Tango are not competitors—they are two
            different expressions of the same passion for partner dancing. While
            Finnish Tango developed its own musical identity in Northern Europe,
            Argentine Tango continues to evolve around the world as an
            improvised social dance built on connection, musicality and
            creativity.
          </p>

          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Many of our students already enjoy Finnish Tango before discovering
            Argentine Tango. Others have never danced before and simply choose
            the style that speaks to them. Whichever path you take, learning
            Argentine Tango offers a unique opportunity to explore movement,
            communication and music in a completely new way.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Argentine Tango vs Neotango</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          One of the questions we hear most often is whether students should
          begin with traditional Argentine Tango or Neotango. The good news is
          that these two styles are not opposites—they are closely connected.
          Neotango grew from the foundations of Argentine Tango, using the same
          principles of balance, connection and partner communication while
          exploring different music and a more contemporary atmosphere.
        </p>

        <div className="overflow-hidden rounded-[var(--radius)] border border-border">
          <table className="w-full text-left">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                <th className="p-6 text-[1.7rem] font-semibold">Feature</th>
                <th className="p-6 text-[1.7rem] font-semibold">
                  Argentine Tango
                </th>
                <th className="p-6 text-[1.7rem] font-semibold">Neotango</th>
              </tr>
            </thead>

            <tbody className="text-[1.7rem]">
              <tr className="border-b border-border">
                <td className="p-6 font-medium">Music</td>
                <td className="p-6 text-muted-foreground">
                  Traditional tango orchestras
                </td>
                <td className="p-6 text-muted-foreground">
                  Electronic, alternative and contemporary music
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Improvisation</td>
                <td className="p-6 text-muted-foreground">
                  Strong emphasis on traditional tango vocabulary
                </td>
                <td className="p-6 text-muted-foreground">
                  More freedom to experiment and explore movement
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Atmosphere</td>
                <td className="p-6 text-muted-foreground">
                  Traditional milongas
                </td>
                <td className="p-6 text-muted-foreground">
                  Relaxed and contemporary social events
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Technique</td>
                <td className="p-6 text-muted-foreground">
                  Connection, posture, embrace and musicality
                </td>
                <td className="p-6 text-muted-foreground">
                  The same foundations with greater movement possibilities
                </td>
              </tr>

              <tr>
                <td className="p-6 font-medium">Best For</td>
                <td className="p-6 text-muted-foreground">
                  Lovers of traditional tango culture and music
                </td>
                <td className="p-6 text-muted-foreground">
                  Dancers who enjoy modern music and creative exploration
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-16 space-y-8">
          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            At Tango Club Helsinki, we believe the strongest Neotango dancers
            are those who first develop a solid foundation in Argentine Tango.
            Learning how to walk, embrace, navigate the dance floor and
            communicate with a partner makes it much easier to enjoy the
            creative freedom that Neotango offers.
          </p>

          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            That's why many of our students begin with our beginner Argentine
            Tango classes and later discover Neotango through dedicated
            workshops, weekly classes and social events. Rather than choosing
            one over the other, many dancers enjoy both styles depending on the
            music, the event and the experience they're looking for.
          </p>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Argentine Tango vs Tango Barre</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Although they both share a passion for movement, Argentine Tango and
          Tango Barre have very different purposes. Argentine Tango is a partner
          dance based on communication, musicality and improvisation, while
          Tango Barre is a solo fitness class inspired by the posture, balance
          and body mechanics of tango. Rather than replacing one another, they
          complement each other perfectly.
        </p>

        <div className="overflow-hidden rounded-[var(--radius)] border border-border">
          <table className="w-full text-left">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                <th className="p-6 text-[1.7rem] font-semibold">Feature</th>
                <th className="p-6 text-[1.7rem] font-semibold">
                  Argentine Tango
                </th>
                <th className="p-6 text-[1.7rem] font-semibold">Tango Barre</th>
              </tr>
            </thead>

            <tbody className="text-[1.7rem]">
              <tr className="border-b border-border">
                <td className="p-6 font-medium">Partner</td>
                <td className="p-6 text-muted-foreground">
                  Danced with a partner
                </td>
                <td className="p-6 text-muted-foreground">
                  Individual training
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Focus</td>
                <td className="p-6 text-muted-foreground">
                  Connection, improvisation and musicality
                </td>
                <td className="p-6 text-muted-foreground">
                  Strength, posture, flexibility and balance
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Music</td>
                <td className="p-6 text-muted-foreground">
                  Tango, vals and milonga
                </td>
                <td className="p-6 text-muted-foreground">
                  A variety of inspiring music
                </td>
              </tr>

              <tr className="border-b border-border">
                <td className="p-6 font-medium">Main Goal</td>
                <td className="p-6 text-muted-foreground">
                  Learn to dance confidently with others
                </td>
                <td className="p-6 text-muted-foreground">
                  Improve body awareness and physical conditioning
                </td>
              </tr>

              <tr>
                <td className="p-6 font-medium">Perfect For</td>
                <td className="p-6 text-muted-foreground">
                  Anyone who wants to learn social dancing
                </td>
                <td className="p-6 text-muted-foreground">
                  Dancers and non-dancers looking to improve movement quality
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-16 space-y-8">
          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Many beginners discover that combining Argentine Tango with Tango
            Barre helps them progress more comfortably. Improved posture,
            stronger legs, better balance and increased body awareness often
            make learning tango feel more natural and enjoyable.
          </p>

          <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground">
            Whether your goal is to become a better dancer or simply enjoy a
            unique way of moving, the combination of Argentine Tango and Tango
            Barre offers both artistic expression and physical well-being.
          </p>
        </div>
      </Section>
      <Section>
        <AppearOnScroll className="w-full mt-4">
          <img
            src="/milongas/milonga11.jpg"
            alt="Beginners learning Argentine Tango at Tango Club Helsinki"
            loading="eager"
            decoding="async"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "16 / 9" }}
          />
        </AppearOnScroll>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Your Tango Journey</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Every dancer starts with a single step. Argentine Tango isn't about
          becoming perfect overnight—it's about enjoying the journey. Here's
          what a typical learning path looks like for many of our students.
        </p>

        <div className="relative max-w-[90rem] mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border hidden md:block" />

          {[
            {
              title: "Your First Class",
              time: "Week 1",
              description:
                "Learn your first steps, discover the embrace and experience the unique connection that makes Argentine Tango so special.",
            },
            {
              title: "Building Confidence",
              time: "Month 1",
              description:
                "Feel comfortable walking with a partner, understand the music and begin dancing simple combinations naturally.",
            },
            {
              title: "Your First Milonga",
              time: "Months 2–3",
              description:
                "Join a social dance event, meet other dancers and experience the welcoming tango community in Helsinki.",
            },
            {
              title: "Explore New Styles",
              time: "Months 4–6",
              description:
                "Continue with improver classes, discover vals, milonga and even Neotango while developing your own dancing style.",
            },
            {
              title: "Dance Anywhere",
              time: "1 Year & Beyond",
              description:
                "Travel, attend festivals and enjoy dancing with people from around the world. Argentine Tango becomes a lifelong hobby and an international community.",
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
          <img
            src="/classes/ale4.jpg"
            alt="Alejandro Herlan teaching Argentine Tango in Helsinki"
            className="w-full rounded-[var(--radius)] object-cover"
            style={{ aspectRatio: "4/5" }}
            loading="lazy"
          />

          <div>
            <p className="uppercase tracking-[0.3rem] text-[1.4rem] text-muted-foreground mb-6">
              Meet Your Teacher
            </p>

            <h2 className={sectionTitle}>
              Learn from an Experienced Argentine Tango Teacher
            </h2>

            <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
              Alejandro Herlan has been teaching Argentine Tango for more than
              25 years, helping thousands of students discover the joy of social
              dancing. Originally from Buenos Aires, he has taught workshops,
              festivals and regular classes in 16 countries, always focusing on
              connection, musicality and clear, beginner-friendly instruction.
            </p>

            <p className="max-w-[70rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-10">
              Whether this is your very first dance class or you're returning
              after many years, you'll learn in a welcoming environment where
              every student is encouraged to progress at their own pace.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              <div className="rounded-[var(--radius)] border border-border p-6 text-center">
                <h3 className="text-[3rem] font-semibold">15+</h3>
                <p className="text-[1.5rem] text-muted-foreground">
                  Years Teaching
                </p>
              </div>

              <div className="rounded-[var(--radius)] border border-border p-6 text-center">
                <h3 className="text-[3rem] font-semibold">16</h3>
                <p className="text-[1.5rem] text-muted-foreground">Countries</p>
              </div>

              <div className="rounded-[var(--radius)] border border-border p-6 text-center">
                <h3 className="text-[3rem] font-semibold">500+</h3>
                <p className="text-[1.5rem] text-muted-foreground">Students</p>
              </div>

              <div className="rounded-[var(--radius)] border border-border p-6 text-center">
                <h3 className="text-[2rem] font-semibold">★★★★★</h3>
                <p className="text-[1.5rem] text-muted-foreground">
                  Google Reviews
                </p>
              </div>
            </div>

            <EditorialLink to="/about">
              Learn More About Alejandro
            </EditorialLink>
          </div>
        </div>
      </Section>
      <Section>
        <h2 className={sectionTitle}>Upcoming Beginner Classes & Workshops</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Ready to take your first step? Choose the option that best fits your
          schedule and learning style. Whether you'd like to try a single class,
          join a structured beginner course or learn through private lessons,
          we're here to help you start your tango journey.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          {[
            {
              title: "Try Out Class",
              date: "Check Upcoming Dates",
              description:
                "A relaxed introduction to Argentine Tango. Perfect if you're curious and want to experience your first lesson before enrolling in a course.",
              price: "From €15",
              link: "/beginner-classes",
              button: "View Try Out Classes",
            },
            {
              title: "Beginner Course",
              date: "New Courses Every Month",
              description:
                "Our complete beginner program teaches the foundations of Argentine Tango step by step in a welcoming and supportive environment.",
              price: "From €69",
              link: "/classes",
              button: "Explore Beginner Courses",
            },
            {
              title: "Monthly Intensive",
              date: "One Saturday per Month",
              description:
                "A focused workshop designed for beginners who prefer longer learning sessions or want to accelerate their progress.",
              price: "See Event",
              link: "/events",
              button: "See Upcoming Intensives",
            },
            {
              title: "Private Lessons",
              date: "Flexible Schedule",
              description:
                "Learn at your own pace with one-to-one coaching. Ideal for complete beginners, couples or anyone looking for personalised instruction.",
              price: "Book Anytime",
              link: "/private-tango-lesson",
              button: "Book Private Lessons",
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
        <h2 className={sectionTitle}>Why Choose Tango Club Helsinki?</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Learning Argentine Tango is about much more than memorising steps. The
          right learning environment makes all the difference. At Tango Club
          Helsinki, we focus on creating a welcoming atmosphere where complete
          beginners feel comfortable, supported and inspired from their very
          first class.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: "👥",
              title: "Small Group Classes",
              description:
                "Smaller class sizes allow every student to receive individual attention and personal feedback throughout the lesson.",
            },
            {
              icon: "❤️",
              title: "No Partner Required",
              description:
                "Come on your own or with a partner. We rotate partners during many exercises so everyone has the opportunity to learn and dance.",
            },
            {
              icon: "🎓",
              title: "Experienced Teaching",
              description:
                "More than 25 years of international teaching experience with a structured and beginner-friendly methodology.",
            },
            {
              icon: "🌍",
              title: "International Community",
              description:
                "Meet dancers from Finland and around the world in a friendly, inclusive and welcoming environment.",
            },
            {
              icon: "📈",
              title: "Clear Learning Path",
              description:
                "From your first class to improver courses, workshops, milongas and festivals, you'll always know what your next step is.",
            },
            {
              icon: "📍",
              title: "Central Helsinki Studio",
              description:
                "A dedicated Argentine Tango studio with weekly classes, workshops and social dancing throughout the year.",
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
        <h2 className={sectionTitle}>Experience the Atmosphere</h2>

        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-16">
          Every tango journey begins with a first step. Discover the welcoming
          atmosphere of our beginner classes, workshops and social events
          through moments shared by our students. From your very first embrace
          to dancing confidently at a milonga, you'll become part of a friendly
          international community that supports your progress every step of the
          way.
        </p>
      </Section>

      <PhotGallery
        title="Life at Tango Club Helsinki"
        description="Beginner classes, workshops, social dancing and unforgettable moments."
        images={[
          {
            src: "/milongas/milonga1.jpg",
            alt: "Beginner Argentine Tango class in Helsinki",
          },
          {
            src: "/milongas/milonga2.jpg",
            alt: "Students learning Argentine Tango together",
          },
          {
            src: "/milongas/milonga4.jpg",
            alt: "Friendly atmosphere during a tango lesson",
          },
          {
            src: "/milongas/milonga5.jpg",
            alt: "Argentine Tango workshop for beginners",
          },
          {
            src: "/milongas/milonga7.jpg",
            alt: "Social dancing at Tango Club Helsinki",
          },
          {
            src: "/milongas/milonga8.jpg",
            alt: "Couples dancing Argentine Tango in Helsinki",
          },
          {
            src: "/milongas/milonga9.jpg",
            alt: "International tango community in Helsinki",
          },
          {
            src: "/milongas/milonga10.jpg",
            alt: "Students enjoying their first tango experience",
          },
          {
            src: "/milongas/milonga11.jpg",
            alt: "Students enjoying their first tango experience",
          },
        ]}
      />

      <Section className="pb-32">
        <div className="relative overflow-hidden rounded-[var(--radius)] border border-border bg-[hsl(var(--editorial-card))] px-8 py-20 md:px-20 md:py-24 text-center">
          <div className="relative z-10 mx-auto max-w-[90rem]">
            <p className="text-[1.4rem] uppercase tracking-[0.35rem] text-muted-foreground mb-8">
              Your Tango Journey Starts Here
            </p>

            <h2 className="text-[4.2rem] md:text-[6rem] font-semibold leading-[1.08] tracking-[-0.02em] mb-8">
              Ready to Take Your
              <br />
              First Tango Step?
            </h2>

            <p className="mx-auto max-w-[68rem] text-[1.9rem] leading-[1.9] text-muted-foreground mb-16">
              Join hundreds of students who have discovered the beauty of
              Argentine Tango at Tango Club Helsinki. Whether you choose a Try
              Out Class, a Beginner Course or Private Lessons, we'll help you
              feel confident from your very first embrace.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
              <a
                href="/beginner-classes"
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
                Join a Beginner Course
              </a>

              <BookingButton
                service={BOOKING_SERVICES.tryOut}
                title="Book a Try Out Class"
                description="Complete the form below to reserve your place."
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
                Book a Try Out Class
              </BookingButton>
            </div>
            <div className="grid md:grid-cols-3 gap-10 border-t border-border pt-12">
              <div>
                <p className="text-[3.4rem] font-semibold mb-2">25+</p>

                <p className="text-[1.6rem] text-muted-foreground">
                  Years of International Teaching
                </p>
              </div>

              <div>
                <p className="text-[3.4rem] font-semibold mb-2">16</p>

                <p className="text-[1.6rem] text-muted-foreground">
                  Countries Where We Have Taught
                </p>
              </div>

              <div>
                <p className="text-[3.4rem] font-semibold mb-2">★★★★★</p>

                <p className="text-[1.6rem] text-muted-foreground">
                  Trusted by Students Across Finland
                </p>
              </div>
            </div>

            <p className="mt-12 text-[1.5rem] text-muted-foreground">
              ✓ No partner required &nbsp;&nbsp;•&nbsp;&nbsp; ✓ Complete
              beginners welcome &nbsp;&nbsp;•&nbsp;&nbsp; ✓ Classes taught in
              English
            </p>
          </div>
        </div>
      </Section>
      <Footer />
    </>
  );
}
