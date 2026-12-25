import { useState } from "react";
import HeaderFI from "@/pages/FI/HeaderFI";
import FooterFI from "@/pages/FI/FooterFI";
import Section from "@/components/Section";
import SEO from "@/components/SEO";
import { useToast } from "@/hooks/use-toast";
import BookingButton from "@/components/BookingButton";
import GettingThere from "@/components/GettingThere";

const Yhteystiedot = () => {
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
      title: "Viesti lähetetty!",
      description: "Palaamme asiaan mahdollisimman pian.",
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
        title="Yhteystiedot | Tango Club Helsinki | Argentiinalainen tango Helsingissä"
        description="Ota yhteyttä Tango Club Helsinkiin tangotunneista, workshopeista ja tanssistudion vuokrauksesta Helsingissä. Kuortaneenkatu 13B, 00520 Helsinki."
        path="/fi/yhteystiedot"
      />
      <HeaderFI />

      <Section className="py-20 lg:py-32">
        <div className="mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="mb-5 text-[1.4rem] uppercase tracking-[0.35em] text-muted-foreground">
                Yhteystiedot
              </p>

              <h1 className="mb-10 text-5xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-7xl xl:text-8xl">
                Ota yhteyttä
                <br />
                Tango Club
                <br />
                Helsinki
              </h1>

              <p className="mb-12 max-w-xl lg:max-w-2xl text-[1.8rem] leading-[1.7] text-muted-foreground">
                Etsitkö{" "}
                <strong>argentiinalaisen tangon tunteja Helsingissä</strong>,
                yksityistunteja, workshopeja, milongoja tai tanssistudiota
                vuokrattavaksi? Ota yhteyttä Tango Club Helsinkiin, niin autamme
                sinua valitsemaan kokemuksellesi ja aikataulullesi sopivimman
                vaihtoehdon.
              </p>

              <BookingButton
                title="Ota yhteyttä Tango Club Helsinkiin"
                description="Lähetä kysymyksesi, niin palaamme asiaan mahdollisimman pian."
                className="bg-foreground text-background border-foreground hover:bg-foreground/90 hover:text-background"
              >
                Ota yhteyttä
              </BookingButton>

              <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8 text-[1.7rem]">
                <a
                  href="https://www.facebook.com/TangoClubHki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-60"
                >
                  Facebook
                </a>

                <a
                  href="https://www.instagram.com/neotangohelsinki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-60"
                >
                  Instagram
                </a>

                <a
                  href="https://www.tiktok.com/@tangoneohelsinki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-60"
                >
                  TikTok
                </a>
              </div>
            </div>

            {/* Right */}
            {/* Right - Google Map */}
            <div className=" lg:block">
              <div className="overflow-hidden rounded-3xl border border-border shadow-xl">
                <iframe
                  title="Tango Club Helsinki -studion sijainti"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.057422790824!2d24.93877067645453!3d60.196332575045695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8da6bd7faf59d8a7%3A0x94c6c2abdcbafc64!2sTANGO%20CLUB%20HELSINKI!5e0!3m2!1sen!2sfi!4v1785524616742!5m2!1sen!2sfi"
                  className="h-[350px] w-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        </div>

        <GettingThere lang="fi" />
      </Section>

      <FooterFI />
    </>
  );
};

export default Yhteystiedot;
