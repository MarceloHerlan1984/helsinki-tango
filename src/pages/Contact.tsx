import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { useToast } from "@/hooks/use-toast";
import studioPhoto from "@/assets/tango club.jpg";
import BookingButton from "@/components/BookingButton";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message sent!",
      description: "We'll get back to you as soon as possible.",
    });

    // Reset form
    setFormData({ firstName: "", lastName: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      <SEO
        title="Contact — Tango Club Helsinki | Argentine Tango in Helsinki"
        description="Contact Tango Club Helsinki for tango classes, workshops and dance studio rental in Helsinki. Kuortaneenkatu 13, 00520 Helsinki."
        path="/contact"
      />
      <Header />
      <Section className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          {/* Left */}

          <div>
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground mb-5">
                Contact
              </p>

              <h1 className="text-[3.6rem] md:text-[5.4rem] font-semibold leading-[1.15] tracking-[-0.01em] mb-10">
                Contact
                <br />
                Tango Club
                <br />
                Helsinki
              </h1>
              <p className="text-2xl text-muted-foreground leading-9 max-w-xl mb-12">
                Looking for <strong>Argentine tango classes in Helsinki</strong>
                , private lessons, workshops, milongas or dance studio rental?
                Get in touch with Tango Club Helsinki and we'll help you choose
                the best option for your experience and schedule.
              </p>

              <BookingButton
                title="Contact Tango Club Helsinki"
                description="Send us your question and we'll get back to you as soon as possible."
                className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
              >
                Contact Us
              </BookingButton>
            </div>
            <div className="inline-flex items-center justify-center  gap-8 mt-12 text-xl">
              <a
                href="https://www.facebook.com/TangoClubHki"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60"
              >
                Facebook
              </a>

              <a
                href="https://www.instagram.com/neotangohelsinki"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60"
              >
                Instagram
              </a>

              <a
                href="https://www.tiktok.com/@tangoneohelsinki"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Right */}

          <div className="flex justify-center lg:justify-end">
            <img
              src={studioPhoto}
              alt="Tango Club Helsinki Studio"
              className="w-full max-w-[520px] h-[380px] rounded-3xl object-cover shadow-xl"
            />
          </div>
        </div>
      </Section>
      <Footer />
    </>
  );
};

export default Contact;
