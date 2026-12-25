import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="About — Tango Club Helsinki | Argentine Tango in Helsinki"
        description="Tango Club Helsinki was founded by Anna Noutere in 2018. Meet our team of Argentine tango and neotango teachers in Helsinki."
        path="/about"
      />
      <Header />

      <Section>
        <div className="py-40">
          <AppearOnScroll>
            <p className="text-[1.3rem] uppercase tracking-[0.3rem] text-muted-foreground mb-5">
              About Us
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h1 className="text-[3.6rem] sm:text-[4.8rem] md:text-[6.5rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-8">
              About Tango Club Helsinki
            </h1>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground">
              Tango Club Helsinki is an international Argentine tango school in
              Helsinki, Finland. Founded in 2018, we bring together authentic
              Argentine tango, contemporary Neotango, and an open, welcoming
              community where dancers of every level can learn, connect, and
              grow through classes, workshops, milongas, private lessons, and
              international events.
            </p>
          </AppearOnScroll>
        </div>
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
              Argentine Tango Teacher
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
                  Originally from Buenos Aires, Argentina, Alejandro Herlan is
                  an internationally experienced Argentine Tango teacher, DJ and
                  event organiser based in Helsinki. He has taught workshops,
                  festivals and private lessons in more than 20 countries, sharing the
                  authentic culture of Argentine Tango with dancers across
                  Europe.
                </p>

                <p>
                  His teaching combines the elegance of traditional Argentine
                  Tango with the creativity of modern Neotango. Every class
                  focuses on embrace, walking, musicality, body awareness and
                  genuine connection, helping dancers build a strong technical
                  foundation while enjoying the social nature of tango.
                </p>

                <p>
                  Throughout his career, Alejandro has taught in cities
                  including Oslo, Stockholm, Tallinn, Warsaw, Nice and Kyiv, as
                  well as performing and DJing at international festivals
                  alongside some of the most respected names in the tango world.
                </p>

                <p>
                  As one of Finland's most active Neotango DJs, he creates
                  musical journeys that blend contemporary tango orchestras,
                  electronic tango and carefully selected alternative music,
                  always adapting to the energy of the dancers and the
                  atmosphere of the room.
                </p>
                <p>
                  Today he teaches regular classes, workshops, private lessons
                  and international festivals while helping grow one of
                  Finland's most active Argentine Tango and Neotango communities
                  through Tango Club Helsinki.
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
                    alt="Alejandro Herlan teaching Argentine Tango in Helsinki"
                    className="w-full h-full object-cover"
                    sizes="100vw"
                  />
                </div>

                <div className="aspect-square overflow-hidden rounded-[28px] bg-muted mt-16">
                  <Img
                    loading="lazy"
                    src={teacher2}
                    alt="Alejandro Herlan teaching Argentine Tango in Helsinki"
                    className="w-full h-full object-cover"
                    sizes="100vw"
                  />
                </div>

                <div className="aspect-square overflow-hidden rounded-[28px] bg-muted -mt-10">
                  <Img
                    loading="lazy"
                    src={teacher3}
                    alt="Alejandro Herlan teaching Argentine Tango in Helsinki"
                    className="w-full h-full object-cover"
                    sizes="100vw"
                  />
                </div>

                <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-muted">
                  <Img
                    loading="lazy"
                    src={teacher4}
                    alt="Alejandro Herlan teaching Argentine Tango in Helsinki"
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
              Tango Barre Founder Helsinki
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
                  alt="Anna Koroleva De Herlan teaching Argentine Tango in Helsinki"
                  className="w-full h-full object-cover"
                  sizes="100vw"
                />
              </div>
            </AppearOnScroll>

            {/* Text */}
            <AppearOnScroll delay={200}>
              <div className="space-y-6 text-[1.6rem] md:text-[1.8rem] leading-8 md:leading-[1.8] text-muted-foreground">
                <p>
                  Originally from Ukraine and now based in Helsinki, Anna
                  Koroleva De Herlan is the founder of Tango Barre Finland and
                  an international Argentine Tango teacher, performer and DJ.
                  Her teaching combines elegance, technique, creativity and body
                  awareness, helping dancers develop both confidence and
                  authentic expression.
                </p>

                <p>
                  She is especially recognised for her expertise in adornos,
                  feminine technique and styling, guiding students to move with
                  precision, balance and musicality while remaining connected to
                  their partners.
                </p>

                <p>
                  Tango Barre combines the posture, coordination and body
                  awareness of Argentine Tango with strength, flexibility and
                  functional fitness. The classes are suitable for both dancers
                  and complete beginners, with no previous dance experience
                  required.
                </p>

                <p>
                  As an international Tango DJ, Anna has performed at festivals
                  and milongas across Europe, creating carefully curated musical
                  journeys that adapt to the dancers and the atmosphere of every
                  event.
                </p>

                <p>
                  She has also taught workshops and performed at festivals and
                  international events in Sweden, Estonia, France, Türkiye and
                  Argentina, sharing her passion for Argentine Tango with
                  dancers of all levels.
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
              Our Philosophy
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[2.8rem] sm:text-[3.6rem] md:text-[5.4rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-12">
              More Than Just Tango Classes
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <div className=" space-y-8 text-[1.7rem] md:text-[1.9rem] leading-[1.9] text-muted-foreground">
              <p>
                At Tango Club Helsinki, we believe that Argentine Tango is much
                more than learning figures or memorising steps. It is a social
                dance built on connection, musicality, communication and the joy
                of sharing every dance with another person.
              </p>

              <p>
                Our classes are designed for dancers of every level, from
                complete beginners taking their very first steps to experienced
                dancers who want to refine their technique, improve musical
                interpretation and discover new ways of expressing themselves
                through Argentine Tango and Neotango.
              </p>

              <p>
                Every lesson combines strong technical foundations with a
                relaxed, welcoming atmosphere where students are encouraged to
                learn at their own pace. We believe that confidence grows
                naturally when people feel comfortable, supported and inspired.
              </p>

              <p>
                Alongside weekly classes, Tango Club Helsinki organises
                workshops, milongas, Neolongas, private lessons and
                international events that bring together dancers, teachers and
                DJs from Finland and around the world. Our goal is to create not
                only better dancers, but a vibrant community where friendships,
                creativity and a shared passion for Argentine Tango continue to
                grow.
              </p>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Section className="py-20 md:py-32">
        <div className=" mx-auto text-center">
          <AppearOnScroll>
            <p className="text-[1.4rem] tracking-[0.3rem] uppercase text-muted-foreground mb-6">
              Join Our Community
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={100}>
            <h2 className="text-[3rem] sm:text-[4rem] md:text-[6rem] font-semibold tracking-[-0.02em] leading-[1.1] mb-10">
              Experience the Spirit of
              <br />
              Argentine Tango in Helsinki
            </h2>
          </AppearOnScroll>

          <AppearOnScroll delay={200}>
            <p className=" mx-auto text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground mb-14">
              Whether you are taking your very first tango steps or looking to
              deepen your technique, Tango Club Helsinki offers a welcoming
              community, experienced teachers and inspiring events throughout
              the year. Join our regular classes, private lessons, workshops and
              milongas, and discover why dancers from Finland and around the
              world choose Tango Club Helsinki.
            </p>
          </AppearOnScroll>

          <AppearOnScroll delay={300}>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/classes">
                <Button
                  size="lg"
                  className="min-w-[220px] bg-foreground text-background hover:bg-foreground/90"
                >
                  Explore Classes
                </Button>
              </Link>

              <Link to="/contact">
                <Button size="lg" variant="outline" className="min-w-[220px]">
                  Contact Us
                </Button>
              </Link>
            </div>
          </AppearOnScroll>
        </div>
      </Section>
      <Footer />
    </div>
  );
};

export default About;
