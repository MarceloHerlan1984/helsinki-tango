import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Section from "@/components/Section";
import { BookingService } from "@/config/booking";
import BookingButton from "@/components/BookingButton";

interface FAQItem {
  question: string;
  answer: string;
  action?: React.ReactNode;
}

interface FAQSectionProps {
  title: string;
  description: string;
  faqs: FAQItem[];
  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
  ctaButtonHref?: string;
  action?: React.ReactNode;
  buttonText: string;
  bookingService: BookingService;
}
export default function FAQSection({
  title,
  action,
  description,
  faqs,
  ctaTitle = "Still have questions?",
  ctaDescription = "We're happy to help! Send us a message and we'll get back to you as soon as possible.",
  ctaButtonText = "Contact Us",
  ctaButtonHref = "/contact",
  buttonText,
  bookingService,
}: FAQSectionProps) {
  return (
    <>
      {/* Hero */}
      <Section>
        <div className="text-center w-full max-w-[80rem] mx-auto">
          <h2 className="text-[4rem] md:text-[5.6rem] font-semibold tracking-[-0.01em] leading-[1.1] mb-10">
            {title}
          </h2>

          <p className="text-[1.8rem] text-muted-foreground leading-[1.9] max-w-[70rem] mx-auto">
            {description}
          </p>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="max-w-[80rem] w-full mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-border"
              >
                <AccordionTrigger className="text-[1.8rem] font-medium text-left hover:no-underline py-8">
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent className="text-[1.8rem] leading-[1.9] text-muted-foreground pb-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center max-w-[70rem] mx-auto border-t border-border pt-[4rem]">
          <h3 className="text-[3.2rem] font-semibold leading-[1.2] mb-8">
            {ctaTitle}
          </h3>

          <p className="text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
            {ctaDescription}
          </p>

          <BookingButton service={bookingService}>{buttonText}</BookingButton>
        </div>
      </Section>
    </>
  );
}
