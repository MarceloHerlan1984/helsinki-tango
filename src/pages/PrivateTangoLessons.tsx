import AppearOnScroll from "@/components/AppearOnScroll";
import BookingButton from "@/components/BookingButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PhotoGallery from "@/components/PhotGallery";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import Img from "@/components/Img";
import PrivateLessonPricing from "@/components/PrivateLessonPricing";
import { privateLessonsEN, privateLessonsFI, privateLessonsFaqJsonLd } from "@/data/privateLessons";

function PrivateTangoLessons() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SEO
        title="Private Tango Lessons in Helsinki | Tango Club Helsinki"
        description="Private Argentine Tango lessons in Helsinki for beginners and advanced dancers. Personalised one-to-one coaching with experienced international teachers."
        path="/private-tango-lesson"
        jsonLd={privateLessonsFaqJsonLd(privateLessonsEN.faqs)}
      />
      <Section className="pt-20 md:pt-32 pb-16">
        <AppearOnScroll>
          <div className="text-center">
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Private Tango Lessons
            </p>

            <h1 className="text-[4rem] md:text-[6.2rem] font-semibold leading-[1.05] tracking-[-0.02em] mb-8">
              Private Argentine Tango
              <br />
              Lessons in Helsinki
            </h1>

            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-[85rem] mx-auto mb-12">
              Learn Argentine Tango with personalised one-to-one coaching in
              Helsinki. Whether you're taking your first steps, preparing for a
              wedding, improving your social dancing or refining advanced
              technique, every lesson is tailored to your goals, experience and
              learning pace.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <BookingButton
                title="Book a Private Tango Lesson"
                description="Tell us about your experience and goals. We'll help you plan the perfect private lesson."
                className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
              >
                Book a Private Lesson
              </BookingButton>

              <Link
                to="/contact"
                className="inline-flex justify-center items-center text-[1.5rem] font-medium px-6 h-[48px] rounded-full border border-border hover:bg-foreground hover:text-background transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </AppearOnScroll>
      </Section>
      <PrivateLessonPricing lang="en" />
      <Section className="pb-16">
        <AppearOnScroll>
          <div className="overflow-hidden rounded-[36px]">
            <Img
              src="/classes/g28.jpg"
              alt="Private Argentine Tango lesson in Helsinki at Tango Club Helsinki"
              className="w-full aspect-[16/9] object-cover"
              sizes="100vw"
            />
          </div>
        </AppearOnScroll>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Why Choose Private Argentine Tango Lessons?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Private Argentine Tango lessons offer a learning experience that is
            completely tailored to you. Instead of following the pace of a
            group, every session focuses on your individual goals, helping you
            progress faster while building confidence and solid technique.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Your teacher can immediately identify habits that slow your progress
            and provide personalised exercises to improve posture, embrace,
            balance, musicality and connection. This individual feedback allows
            you to develop naturally and efficiently, whether you are learning
            Argentine Tango for the first time or refining advanced skills.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Private coaching also gives you complete flexibility. Lessons can
            focus on traditional Argentine Tango, Vals, Milonga or Neotango,
            depending on your interests. Every class is adapted to your
            experience, preferred learning style and personal objectives.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            At Tango Club Helsinki, our goal is not only to teach figures but to
            help you become a confident social dancer who enjoys the music,
            communicates naturally with a partner and feels comfortable dancing
            anywhere in the world.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Who Are Private Tango Lessons For?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Private Argentine Tango lessons are suitable for dancers of every
            level, from complete beginners taking their first steps to
            experienced dancers looking to refine technique and musical
            interpretation. Every lesson is adapted to your goals, allowing you
            to learn at your own pace in a relaxed and supportive environment.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Complete Beginners
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                If you've never danced Argentine Tango before, private lessons
                provide the ideal introduction. You'll learn the fundamentals of
                posture, walking, embrace and connection without feeling
                pressured to keep up with a group.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">Couples</h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Many couples enjoy learning together as a shared hobby. Private
                lessons also offer an excellent opportunity to prepare for
                weddings, anniversaries or other special occasions with
                confidence and elegance.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Social Dancers
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Improve navigation, musicality, floorcraft and partner
                connection to feel more comfortable at milongas and social tango
                events in Finland and around the world.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Advanced Dancers
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Refine advanced technique, improve body mechanics, explore
                improvisation and develop a deeper understanding of Argentine
                Tango musicality through personalised coaching.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Festival & Performance Preparation
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Whether you're preparing for a tango festival, a demonstration
                or a performance, private coaching helps you polish technique,
                confidence and stage presence while working toward your specific
                goals.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            What Can You Learn in Private Tango Lessons?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-10">
            Every private lesson is adapted to your experience and personal
            goals. Some students want to learn the fundamentals of Argentine
            Tango, while others focus on refining advanced technique or
            preparing for social dancing, performances or festivals. Together,
            we create a personalised learning plan that helps you progress
            efficiently and enjoy every step of the journey.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Walking Technique & Posture
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Build a strong foundation through balance, posture, axis, weight
                transfer and elegant walking—the essential elements of authentic
                Argentine Tango.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Embrace & Partner Connection
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Learn how to communicate comfortably with your partner through
                body awareness, timing and connection instead of force or
                memorised movements.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Musicality & Interpretation
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Discover how to recognise phrasing, rhythm and orchestral
                dynamics so your dancing reflects the character of the music
                instead of simply following steps.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Social Dancing & Navigation
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Improve floorcraft, navigation and improvisation so you can
                dance confidently at crowded milongas while respecting other
                couples on the dance floor.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Milonga, Vals & Neotango
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Expand your repertoire by learning the rhythm of Milonga, the
                flowing elegance of Tango Vals or the creative possibilities of
                modern Neotango and alternative music.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Advanced Technique
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Experienced dancers can work on pivots, giros, sacadas, boleos,
                volcadas, colgadas, adornos, musical expression and the subtle
                details that transform good dancing into exceptional social
                tango.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Learn with International Argentine Tango Teachers
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Private lessons at Tango Club Helsinki are taught by experienced
            international Argentine Tango professionals who combine authentic
            tango tradition with a modern and student-focused teaching approach.
            Every lesson is designed to help you understand not only how to
            perform a movement, but also why it works and how it can be adapted
            naturally to different partners and musical styles.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Originally from Buenos Aires, Alejandro Herlan has spent years
            teaching, performing and DJing at festivals, workshops and tango
            events across Europe. His classes place special emphasis on
            musicality, connection, improvisation and the social nature of
            Argentine Tango, helping students become confident dancers rather
            than simply memorising figures.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Anna Koroleva De Herlan complements this approach through her
            expertise in body awareness, posture, balance, feminine technique
            and movement quality. As the creator of Tango Barre in Finland, she
            combines tango technique with functional movement, helping students
            develop elegance, stability and greater confidence on the dance
            floor.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Together, they create a welcoming learning environment where dancers
            of every age and experience level receive personalised guidance,
            practical feedback and the support needed to enjoy authentic
            Argentine Tango both in Helsinki and at tango events around the
            world.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Why Students Choose Private Tango Coaching
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-10">
            Every dancer has different goals, learning styles and previous
            experience. Private coaching allows each lesson to be fully
            personalised, helping you progress efficiently while enjoying the
            learning process. Whether you want to prepare for your first
            milonga, improve your technique or simply feel more comfortable
            dancing, private lessons offer a flexible and highly effective way
            to achieve your goals.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Learn at Your Own Pace
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                There is no need to keep up with a group. Every lesson follows
                your own rhythm, giving you the time to fully understand each
                concept before moving on.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Receive Immediate Feedback
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Small adjustments to posture, balance, embrace or timing can
                make a significant difference. Private coaching provides
                continuous feedback that helps you improve much faster.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Flexible Learning
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Focus on exactly what you want to learn, from traditional
                Argentine Tango and Milonga to Vals, Neotango, musicality or
                advanced improvisation.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Build Confidence
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Many students choose private lessons before attending their
                first milonga, travelling to tango festivals or joining regular
                group classes. Individual coaching helps you feel comfortable
                and confident on the social dance floor.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Personal Goals
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Whether you are preparing for a wedding, a performance, a
                competition or simply dancing for pleasure, every lesson is
                designed around your personal objectives.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <>
          <PhotoGallery
            title="Private Tango Lessons in Helsinki"
            description="A glimpse into our personalised Argentine Tango coaching sessions at Tango Club Helsinki."
            images={[
              {
                src: "/classes/g28.jpg",
                alt: "Private Argentine Tango lesson in Helsinki",
              },
              {
                src: "/classes/g25.jpg",
                alt: "Couple taking a private tango lesson",
              },
              {
                src: "/classes/g20.jpg",
                alt: "Argentine Tango coaching at Tango Club Helsinki",
              },

              {
                src: "/classes/g4.jpg",
                alt: "Learning Argentine Tango with a private teacher",
              },
              {
                src: "/classes/g7.jpg",
                alt: "One-to-one tango lesson for beginners",
              },

              {
                src: "/classes/g14.jpg",
                alt: "Private tango practice in Helsinki",
              },
            ]}
          />

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6 w-full">
            <Link
              to="/gallery"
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
              View Full Gallery
            </Link>

            <BookingButton
              title="Book a Private Tango Lesson"
              description="Tell us about your goals and we'll organise the perfect private lesson for you."
              className="h-[56px] px-8 md:px-12"
            >
              Book a Private Lesson
            </BookingButton>
          </div>
        </>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            What to Expect from Your First Private Tango Lesson
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Your first private lesson is designed to help you feel comfortable
            and confident from the very beginning. There is no pressure to
            perform and no previous dance experience is required. We begin by
            getting to know your goals, your previous experience and what you
            would like to achieve through Argentine Tango.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Depending on your level, the lesson may include posture, balance,
            walking, embrace, connection, musicality and simple social dancing
            exercises. More experienced dancers can work on specific technical
            challenges, improvisation, navigation, advanced movements or musical
            interpretation.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Every lesson is completely personalised. Some students attend alone,
            while others come with a partner. Together we create a learning plan
            that matches your objectives and allows you to progress naturally
            while enjoying the beauty of Argentine Tango.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Our studio is located in Helsinki and offers a calm, welcoming
            atmosphere where you can focus on learning without distractions.
            Whether your goal is social dancing, preparing for a special event
            or simply discovering a new passion, we are here to help you enjoy
            every step of your tango journey.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Why Learn Argentine Tango at Tango Club Helsinki?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Tango Club Helsinki is one of Finland's leading centres for
            Argentine Tango, welcoming dancers from Helsinki, across Finland and
            around the world. Our mission is to provide high-quality instruction
            in a relaxed, supportive and international environment where every
            student can develop with confidence.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            We believe that Argentine Tango is more than learning steps. It is
            about communication, musicality, balance, creativity and the joy of
            sharing a dance with another person. Every private lesson reflects
            this philosophy, combining solid technical foundations with
            practical skills that can be used immediately on the social dance
            floor.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Students appreciate our personalised teaching approach, flexible
            lesson planning and friendly atmosphere. Whether your goal is to
            dance comfortably at milongas, prepare for a special occasion or
            simply enjoy a new hobby, we adapt every lesson to your needs and
            help you progress at a pace that feels natural.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            By choosing private Argentine Tango lessons at Tango Club Helsinki,
            you gain access to experienced international teachers, individual
            coaching and a welcoming tango community that continues to support
            your development long after your first lesson.
          </p>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            The Benefits of Private Argentine Tango Lessons
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Argentine Tango is much more than a dance. It is an activity that
            develops body awareness, musicality, communication and confidence
            while offering an enjoyable way to stay physically active. Private
            lessons provide a personalised learning experience that allows you
            to build these skills at your own pace.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Improve Balance and Coordination
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Tango develops posture, coordination, body control and stability
                through natural movement rather than repetitive exercise.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Build Confidence
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                As your technique improves, you'll feel more relaxed and
                confident, both on the dance floor and in social situations.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Develop Musicality
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Learn to hear rhythm, phrasing and expression in the music,
                creating a deeper connection between movement and sound.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">Stay Active</h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Dancing is an enjoyable form of physical activity that improves
                mobility, flexibility and endurance while being gentle on the
                body.
              </p>
            </div>

            <div>
              <h3 className="text-[2.2rem] font-semibold mb-2">
                Meet New People
              </h3>

              <p className="text-[1.8rem] leading-[1.8] text-muted-foreground">
                Argentine Tango is a social dance enjoyed around the world.
                Private lessons prepare you to participate confidently in
                milongas, festivals and tango communities both in Finland and
                internationally.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="py-16">
        <div>
          <h2 className="text-[3rem] md:text-[4rem] font-semibold mb-8">
            Private Lessons or Group Classes?
          </h2>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Both private lessons and group classes offer valuable ways to learn
            Argentine Tango, and many students choose to combine them. The best
            option depends on your goals, previous experience and preferred
            learning style.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Private lessons provide completely personalised coaching. Every
            minute of the lesson is dedicated to your progress, allowing you to
            improve faster, ask questions freely and focus on the techniques
            that matter most to you. They are ideal for beginners who want
            individual attention, couples preparing for a wedding, experienced
            dancers refining their technique and anyone with specific learning
            objectives.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-8">
            Group classes offer a different experience. They allow you to meet
            new people, dance with different partners and become part of
            Helsinki's growing Argentine Tango community. Dancing with a variety
            of partners also helps develop adaptability, musicality and social
            dancing skills.
          </p>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground">
            Many of our students begin with private lessons to build confidence
            and a solid technical foundation before joining regular group
            classes and social events. This combination provides the fastest
            progress while allowing you to enjoy every aspect of Argentine
            Tango.
          </p>
        </div>
      </Section>
      <Section className="py-20 md:py-32">
        <AppearOnScroll>
          <div className="text-center">
            <p className="text-[1.4rem] uppercase tracking-[0.3rem] text-muted-foreground mb-6">
              Book Your First Lesson
            </p>

            <h2 className="text-[3.2rem] md:text-[5.4rem] font-semibold leading-[1.1] tracking-[-0.02em] mb-8">
              Start Your Argentine Tango
              <br />
              Journey Today
            </h2>

            <p className="text-[1.8rem] md:text-[2rem] leading-[1.8] text-muted-foreground max-w-[90rem] mx-auto mb-12">
              Whether you're taking your very first steps, looking to improve
              your social dancing, preparing for a wedding or refining advanced
              technique, our private Argentine Tango lessons are tailored to
              your individual goals. Join Tango Club Helsinki and discover how
              personalised coaching can help you become a more confident,
              musical and connected dancer.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <BookingButton
                title="Book a Private Tango Lesson"
                description="Tell us about your experience, goals and availability. We'll help you plan the perfect private lesson."
                className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
              >
                Book a Private Lesson
              </BookingButton>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center h-[48px] px-6 rounded-full border border-border text-[1.5rem] font-medium hover:bg-foreground hover:text-background transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </AppearOnScroll>
      </Section>
      <Footer />
    </div>
  );
}

export default PrivateTangoLessons;
