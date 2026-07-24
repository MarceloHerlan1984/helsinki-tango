import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import portrait from "@/assets/tango club.jpg";
import teacher1 from "@/assets/ale6.jpg";
import teacher2 from "@/assets/ale2.jpg";
import teacher3 from "@/assets/ale7.jpg";
import teacher4 from "@/assets/ale4.jpg";
import anna from "@/assets/anna noutere 2.jpeg";
import anna2 from "@/assets/hanna.jpg";
const About = () => {
  useEffect(() => {
    document.title = "About — Tango Club Helsinki";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="About — Tango Club Helsinki | Argentine Tango in Helsinki"
        description="Tango Club Helsinki was founded by Anna Noutere in 2018. Meet our team of Argentine tango and neotango teachers in Helsinki."
        path="/about"
      />
      <Header />

      <Section className="pt-20 md:pt-40">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <AppearOnScroll>
              <p className="text-[1.3rem] md:text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-4 md:mb-6">
                Meet the Founder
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
                  Anna Noutere founded Tango Club Helsinki in 2018 with a clear
                  vision: to create a welcoming place where people could
                  experience Argentine tango in an open, relaxed and inclusive
                  atmosphere.
                </p>

                <p>
                  Her idea was never simply to teach dance steps. Instead, she
                  wanted to build a community where connection, curiosity and
                  respect would always come before performance.
                </p>

                <p>
                  Under her leadership, Tango Club Helsinki has become known for
                  its warm atmosphere, high-quality workshops with
                  internationally respected teachers, and events where both
                  experienced dancers and complete beginners feel equally
                  welcome.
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
              <img
                src={anna}
                alt="Anna Noutere"
                className="w-full h-full object-cover"
              />
            </div>
          </AppearOnScroll>
        </div>
      </Section>

      <Section className="pt-20 md:pt-40">
        <div className="max-w-[120rem] mx-auto">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Teacher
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
                  Originally from Argentina and now based in Helsinki, Alejandro
                  has spent more than a decade teaching, DJing and building
                  tango communities across Europe.
                </p>

                <p>
                  His teaching combines the elegance of traditional Argentine
                  tango with the creativity of modern Neotango. Classes focus on
                  embrace, walking, body awareness, musicality and genuine
                  connection between partners.
                </p>

                <p>
                  Alejandro has taught workshops and festivals in cities
                  including Oslo, Stockholm, Tallinn, Warsaw, Nice and Kiev,
                  sharing a teaching approach that balances strong technical
                  foundations with freedom of expression.
                </p>

                <p>
                  As one of Finland's most active Neotango DJs, he creates
                  musical journeys that blend contemporary tango orchestras,
                  electronic tango and carefully selected alternative music,
                  always adapting to the energy of the dancers and the
                  atmosphere of the room.
                </p>
              </div>
            </AppearOnScroll>

            {/* Photos */}
            <AppearOnScroll delay={300}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-muted">
                  <img
                    src={teacher1}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="aspect-square overflow-hidden rounded-[28px] bg-muted mt-16">
                  <img
                    src={teacher2}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="aspect-square overflow-hidden rounded-[28px] bg-muted -mt-10">
                  <img
                    src={teacher3}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-muted">
                  <img
                    src={teacher4}
                    alt=""
                    className="w-full h-full object-cover"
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
            <p className="text-[1.3rem] md:text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-4 md:mb-6">
              Teacher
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
                <img
                  src={anna2}
                  alt="Anna Koroleva De Herlan"
                  className="w-full h-full object-cover"
                />
              </div>
            </AppearOnScroll>

            {/* Text */}
            <AppearOnScroll delay={200}>
              <div className="space-y-6 text-[1.6rem] md:text-[1.8rem] leading-8 md:leading-[1.8] text-muted-foreground">
                <p>
                  Originally from Ukraine and now based in Helsinki, Anna is the
                  creator and founder of Tango Barre in Finland. She brings
                  together elegance, technique, aesthetics, and creativity in
                  every class she teaches.
                </p>

                <p>
                  She is especially known for her expertise in adornos, feminine
                  technique, and femme style, helping dancers move with
                  confidence, precision, and authenticity.
                </p>

                <p>
                  Anna's Tango Barre classes combine the posture, balance,
                  coordination, and body awareness of Argentine Tango with
                  strength, flexibility, and functional fitness. No dance
                  experience is required, making the class accessible to
                  everyone.
                </p>

                <p>
                  As an international Tango DJ, Anna has performed at festivals
                  and milongas across Europe. Her carefully crafted music sets
                  create an inspiring atmosphere, always adapting to the dancers
                  and the energy of the dance floor.
                </p>

                <p>
                  As an international Argentine Tango teacher, Anna has taught
                  workshops and performed at festivals and events in Sweden,
                  Estonia, France, Turkey, and Argentina.
                </p>
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </Section>
      <Footer />
    </div>
  );
};

export default About;
