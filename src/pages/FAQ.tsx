import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is a monthly package?",
      answer:
        "A monthly package is a one-month enrollment for one specific weekly group course. It includes all scheduled lessons for that course during the selected month (typically 4–5 classes, depending on the calendar). The package is valid from the first to the last day of the month. It is designed for one specific group and cannot be used as flexible or private lesson hours.",
    },
    {
      question: "Can I join more than one weekly group?",
      answer:
        "Yes! You can enroll in two or three weekly group courses. We offer discounted rates for multiple monthly packages. Two groups typically include 8–10 lessons per month, while three groups include 12–15 lessons, depending on the month's schedule.",
    },
    {
      question: "What happens if I miss a class?",
      answer:
        "Monthly course fees reserve your place in a specific group. Missed classes are considered part of the course and cannot be rescheduled, refunded, or transferred.",
    },
    {
      question: "Can I take multiple classes per week?",
      answer:
        "Absolutely! You can enroll in more than one weekly group, such as Beginner and Tango Barre or Intermediate and Advanced. We also offer discounted pricing when you register for multiple monthly courses.",
    },

    {
      question: "Do I need a partner to join the classes?",
      answer:
        "No. You can join with or without a partner. We rotate partners during class when appropriate and do our best to keep a balanced leader/follower ratio so everyone gets plenty of practice.",
    },
    {
      question: "I've never danced before. Can I start?",
      answer:
        "Absolutely! Our beginner courses are designed for people with no previous dance experience. We'll guide you step by step in a friendly and supportive environment.",
    },
    {
      question: "What should I wear to class?",
      answer:
        "Wear comfortable clothes that allow you to move freely. Shoes with smooth soles are recommended, but you don't need professional tango shoes for your first classes.",
    },
    {
      question: "What's the difference between Argentine Tango and Neotango?",
      answer:
        "Argentine Tango is traditionally danced to classic tango orchestras, while Neotango embraces modern music such as electronic, alternative, indie, and contemporary genres, offering more freedom for musical interpretation and movement.",
    },
    {
      question: "How long does it take to learn tango?",
      answer:
        "You'll be dancing from your very first lesson. Like any skill, improvement comes with regular practice, but most students feel comfortable social dancing after completing a beginner course.",
    },
    {
      question: "Can I join after the course has already started?",
      answer:
        "Absolutely! Twice a month we run a Tango from Zero Intensive for complete beginners. It covers the essential fundamentals and prepares you to join one of our regular beginner courses with confidence.",
    },
    {
      question: "Do you organize milongas and social events?",
      answer:
        "Yes! We regularly organize traditional milongas, neolongas, workshops, and special events where students can practice, meet other dancers, and enjoy the tango community.",
    },
    {
      question: "Where are the classes held?",
      answer:
        "Our classes take place at Tango Club Helsinki, Kuortaneenkatu 13, 2nd floor, Helsinki. The studio is easily accessible by public transport.",
    },
    {
      question: "Can I take private lessons?",
      answer:
        "Yes. We offer private lessons for individuals and couples. Private classes are tailored to your goals, whether you're a complete beginner, preparing for an event, or looking to improve your technique.",
    },

    {
      question: "What is Tango Barre?",
      answer:
        "Tango Barre is a unique fitness class inspired by Argentine Tango. It combines posture, balance, coordination, flexibility, and strength exercises with elegant tango movements. No partner or previous dance experience is required, making it a fun and effective way to improve your body awareness while enjoying the essence of tango.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <Section>
        <div className="text-center w-full max-w-[80rem] mx-auto">
          <h2 className="text-[3.4rem] md:text-[4.2rem] lg:text-[6rem] font-semibold tracking-[-0.01em] leading-[1.2] md:leading-[1] mb-[2rem]">
            Questions Before Your First Class?
          </h2>
          <p className="text-[1.8rem] md:text-[2rem] text-muted-foreground leading-[1.8]">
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
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-border"
              >
                <AccordionTrigger className="text-[1.8rem] md:text-[2rem] font-medium text-left hover:no-underline py-6 w-full">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[1.6rem] leading-[1.8] text-muted-foreground pb-6 w-full">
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
          <h3 className="text-[2.4rem] font-semibold mb-[1.5rem]">
            Still have questions?
          </h3>
          <p className="text-muted-foreground mb-10">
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
      <Footer />
    </div>
  );
};

export default FAQ;
