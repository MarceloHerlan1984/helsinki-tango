import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";

import RentStudioDialog from "@/components/RentStudioDialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import BookingButton from "@/components/BookingButton";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { defaultCls } from "@/lib/defaultCls";

const services = [
  {
    id: "wedding",
    title: "Wedding Choreography",
    link: "/wedding-dance-helsinki",
    description:
      "Create an unforgettable first dance with a choreography designed around your music and your story.",
    image: "/classes/g25.jpg",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    link: "/corporate-entertainment-helsinki",
    description:
      "Interactive tango experiences for companies, conferences and team-building events.",
    image: "/classes/g23.jpg",
  },
  {
    id: "private",
    title: "Private Lessons",
    link: "/private-tango-lesson",
    description:
      "One-on-one coaching tailored to your goals, whether you're a beginner or an experienced dancer.",
    image: "/classes/g28.jpg",
  },
  {
    id: "group",
    title: "Group Lessons",
    link: "/classes",
    description:
      "Learn and grow together in a friendly, social environment. Our group classes are designed for all levels, helping you build confidence, improve your technique, and enjoy the experience of dancing with different partners.",
    image: "/classes/g20.jpg",
  },
];

const faqs = [
  {
    question: "Do I need previous dance experience?",
    answer:
      "No. Most of our services are suitable for complete beginners. Whether you book private lessons, group classes or wedding dance coaching, every session is adapted to your experience and goals.",
  },
  {
    question: "Do I need a partner?",
    answer:
      "No. Many students join without a partner. Private lessons are available for individuals and couples, while group classes provide opportunities to dance with different partners.",
  },
  {
    question: "How long is a private tango lesson?",
    answer:
      "Private lessons are typically 60 minutes, although longer sessions can be arranged depending on your goals and schedule.",
  },
  {
    question: "Can you create a wedding dance choreography for beginners?",
    answer:
      "Yes. Most wedding couples have little or no dance experience. We create a choreography that matches your music, your personality and the time you have available before your wedding.",
  },
  {
    question: "Do you offer tango performances for events?",
    answer:
      "Yes. Tango Club Helsinki provides professional Argentine Tango performances for weddings, corporate events, private celebrations and cultural festivals.",
  },
  {
    question: "Can companies book corporate tango workshops?",
    answer:
      "Absolutely. Our corporate tango experiences are suitable for conferences, team-building activities, client events and company celebrations. No previous dance experience is required.",
  },
  {
    question: "Where are the lessons held?",
    answer:
      "Lessons are usually held at Tango Club Helsinki in Vallila, Helsinki. We also travel to other venues for workshops, performances and private events when requested.",
  },
  {
    question: "Can I book lessons as a couple?",
    answer:
      "Yes. Couples often choose private lessons to improve their dancing together, prepare for a wedding or simply enjoy learning Argentine Tango at their own pace.",
  },
  {
    question: "Which tango styles do you teach?",
    answer:
      "We teach traditional Argentine Tango, Milonga, Tango Vals, Neotango and Tango Barre, depending on the service and the student's goals.",
  },
  {
    question: "How do I book a tango service?",
    answer:
      "Simply contact Tango Club Helsinki through our website. We'll help you choose the most suitable service, answer your questions and arrange a convenient date and time.",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <>
      <Header />

      <div className="min-h-screen bg-background">
        <SEO
          title="Tango Services Helsinki | Tango Lessons,Wedding Dance,Corporate Events"
          description="Private Argentine tango lessons in Helsinki, wedding first dance choreography and corporate tango experiences with Tango Club Helsinki."
          path="/services"
        />

        <Section className="pt-20 md:pt-28">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Services
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="  text-[3.8rem] md:text-[6rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-20 max-w-[90rem]">
              Tango experiences tailored to every occasion
              <span className=" ml-2 w-3 h-3 bg-red-500 rounded-full translate-y-1"></span>
            </h1>
          </AppearOnScroll>
          <AppearOnScroll delay={200}>
            <p className="text-[1.9rem] leading-[1.8] text-muted-foreground max-w-[90rem] mb-20">
              Tango Club Helsinki offers a wide range of Argentine Tango
              services in Helsinki, including private lessons, wedding dance
              choreography, corporate events, group classes and personalised
              coaching for dancers of all levels.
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
                          title="Book a Tango Service"
                          description="Tell us what you're looking for and we'll recommend the best option for you."
                          className="text-[1.6rem] bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
                        >
                          Book Now
                        </BookingButton>

                        <Link
                          to={service.link}
                          className="inline-flex items-center justify-center text-[1.5rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                        >
                          More Info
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
                      title="Book a Tango Service"
                      description="Tell us what you're looking for and we'll recommend the best option for you."
                      className="w-full sm:w-auto text-[1.6rem] bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
                    >
                      Book Now
                    </BookingButton>

                    <Link
                      to={service.link}
                      className="inline-flex justify-center items-center w-full sm:w-auto text-[1.5rem] font-medium px-8 h-[50px] rounded-full border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
                    >
                      More Info
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Section className="pt-20 md:pt-32">
            <AppearOnScroll>
              <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
                Why Choose Us
              </p>
            </AppearOnScroll>

            <AppearOnScroll delay={100}>
              <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-12">
                More Than Tango Lessons
              </h2>
            </AppearOnScroll>

            <AppearOnScroll delay={200}>
              <div className="grid lg:grid-cols-2 gap-16 text-[1.8rem] leading-[1.85] text-muted-foreground">
                <div className="space-y-8">
                  <p>
                    Tango Club Helsinki offers a wide range of Argentine Tango
                    services designed for dancers, couples, companies and
                    organisations. Whether you are taking your first tango
                    steps, preparing for a wedding, organising a corporate event
                    or looking for individual coaching, our experienced teachers
                    create a personalised experience based on your goals.
                  </p>

                  <p>
                    Every lesson and event combines authentic Argentine Tango,
                    professional instruction and a welcoming atmosphere where
                    learning, creativity and connection come together naturally.
                  </p>
                </div>

                <div className="space-y-8">
                  <p>
                    Based in Helsinki, our dance studio welcomes beginners as
                    well as experienced dancers. Alongside regular classes, we
                    organise private lessons, workshops, performances and
                    special events throughout the year, helping people discover
                    the beauty and social spirit of Argentine Tango.
                  </p>

                  <p>
                    Whatever your reason for dancing, our goal is to create an
                    enjoyable experience that leaves you feeling confident,
                    inspired and connected through music and movement.
                  </p>
                </div>
              </div>
            </AppearOnScroll>
          </Section>
        </Section>
        <Section className="pt-20 md:pt-32">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Our Services
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-16">
              Professional Argentine Tango Services
            </h2>
          </AppearOnScroll>

          <div className="space-y-20">
            <AppearOnScroll delay={200}>
              <div>
                <h3 className="text-[2.6rem] md:text-[3.4rem] font-semibold mb-6">
                  Private Tango Lessons
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Private lessons provide personalised coaching adapted to your
                  experience, goals and learning style. Whether you are
                  completely new to Argentine Tango or already have years of
                  dancing experience, each lesson focuses on the areas you want
                  to improve. Topics may include posture, embrace, walking
                  technique, musicality, connection, improvisation, navigation
                  and social dancing. Individual coaching is one of the most
                  effective ways to progress while receiving immediate feedback
                  from an experienced teacher.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={300}>
              <div>
                <h3 className="text-[2.6rem] md:text-[3.4rem] font-semibold mb-6">
                  Wedding Dance Choreography
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Your first dance should feel natural, elegant and enjoyable.
                  We create wedding choreographies that match your chosen music,
                  your experience and your personality. Whether you would like a
                  simple and romantic dance or a more elaborate performance, we
                  guide you step by step so you can feel relaxed and confident
                  on your special day.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={400}>
              <div>
                <h3 className="text-[2.6rem] md:text-[3.4rem] font-semibold mb-6">
                  Corporate Tango Events
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Argentine Tango offers a unique and engaging experience for
                  companies, conferences and team-building activities.
                  Interactive workshops, demonstrations and social dancing
                  encourage communication, collaboration and creativity in a
                  relaxed atmosphere. Every event is tailored to the size,
                  objectives and schedule of your organisation.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={500}>
              <div>
                <h3 className="text-[2.6rem] md:text-[3.4rem] font-semibold mb-6">
                  Group Tango Classes
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Our weekly group classes offer a welcoming environment where
                  dancers can learn together while developing technique,
                  musicality and confidence. Classes are available for different
                  experience levels and encourage students to dance with
                  different partners, helping them become comfortable and
                  adaptable on the social dance floor.
                </p>
              </div>
            </AppearOnScroll>
          </div>
        </Section>
        <Section className="pt-20 md:pt-32">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Why Tango Club Helsinki
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-16">
              A Personal Approach to Every Tango Experience
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
              <div className="space-y-8">
                <div>
                  <h3 className="text-[2.4rem] font-semibold mb-4">
                    International Experience
                  </h3>

                  <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                    Our teachers have worked with dancers from many different
                    countries, bringing together traditional Argentine Tango,
                    modern teaching methods and years of international
                    experience.
                  </p>
                </div>

                <div>
                  <h3 className="text-[2.4rem] font-semibold mb-4">
                    Personalised Learning
                  </h3>

                  <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                    Every student learns differently. We adapt our teaching to
                    your goals, whether you want to improve technique, prepare
                    for a special event or simply enjoy social dancing with
                    confidence.
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-[2.4rem] font-semibold mb-4">
                    Welcoming Community
                  </h3>

                  <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                    Tango Club Helsinki is more than a dance school. It is a
                    place where people meet, learn, practise and enjoy Argentine
                    Tango in a friendly and supportive atmosphere.
                  </p>
                </div>

                <div>
                  <h3 className="text-[2.4rem] font-semibold mb-4">
                    Flexible Services
                  </h3>

                  <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                    From private lessons and wedding dances to corporate events
                    and weekly classes, our services can be tailored to
                    individuals, couples, groups and organisations of all sizes.
                  </p>
                </div>
              </div>
            </div>
          </AppearOnScroll>
        </Section>
        <Section className="pt-20 md:pt-32">
          <AppearOnScroll>
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              FAQ
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-16">
              Frequently Asked Questions
            </h2>
          </AppearOnScroll>

          <div className="space-y-12">
            <AppearOnScroll delay={200}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Do I need previous dance experience?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  No. Most of our services are suitable for complete beginners.
                  Whether you book private lessons, group classes or wedding
                  dance coaching, we adapt every session to your experience and
                  help you progress at a comfortable pace.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={250}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Do I need a partner?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  No. Many students join without a partner. Private lessons are
                  available for individuals and couples, while group classes
                  provide opportunities to dance with different partners during
                  the lesson.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={300}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Can you create a choreography for our wedding?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Yes. We create personalised wedding dances based on your
                  favourite music, available preparation time and previous dance
                  experience. The goal is to make your first dance enjoyable,
                  elegant and memorable.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={350}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Are corporate tango events suitable for everyone?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Absolutely. Corporate workshops are designed for participants
                  with no dance background. Activities focus on communication,
                  teamwork and shared experiences rather than technical dancing
                  skills.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={400}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  Where are the lessons held?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Most lessons take place at Tango Club Helsinki, our dedicated
                  dance studio in Helsinki. We also provide workshops,
                  performances and corporate events at external venues when
                  required.
                </p>
              </div>
            </AppearOnScroll>

            <AppearOnScroll delay={450}>
              <div>
                <h3 className="text-[2.2rem] font-semibold mb-4">
                  How do I book a service?
                </h3>

                <p className="text-[1.8rem] leading-[1.85] text-muted-foreground">
                  Simply contact Tango Club Helsinki through our website. We'll
                  discuss your goals, recommend the most suitable service and
                  help you arrange a convenient date and time.
                </p>
              </div>
            </AppearOnScroll>
          </div>
        </Section>
        {/* Hero Section */}
        <Section>
          <div className="text-center w-full max-w-[80rem] mx-auto">
            <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
              Questions Before Your First Class?
            </h2>
            <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
              Find answers to the most common questions about our tango classes,
              beginner courses, private lessons, milongas, and how to get
              started at Tango Club Helsinki.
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
                Start Your Tango Journey
              </p>

              <h2 className="text-[3rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-8">
                Ready to Experience
                <br />
                Argentine Tango?
              </h2>

              <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-[80rem] mx-auto mb-12">
                Whether you're looking for private tango lessons, group classes,
                wedding dance choreography or a memorable corporate event, Tango
                Club Helsinki is here to help. Join one of Finland's most active
                Argentine Tango communities and discover the joy of dancing with
                experienced international teachers.
              </p>

              <div className="flex flex-wrap justify-center gap-5">
                <BookingButton
                  title="Book a Tango Service"
                  description="Tell us what you're looking for and we'll recommend the best option for you."
                  className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
                >
                  Book a Service
                </BookingButton>

                <a
                  href="/contact"
                  className="inline-flex justify-center items-center text-[1.5rem] font-medium px-6 h-[48px] rounded-full border border-border hover:bg-foreground hover:text-background transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </AppearOnScroll>
        </Section>
        <Footer />
      </div>
    </>
  );
}
