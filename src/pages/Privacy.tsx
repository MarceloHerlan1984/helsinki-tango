import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArticleContent } from "@/components/ArticleComponents";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Privacy Policy — Tango Club Helsinki"
        description="Privacy policy of Tango Club Helsinki."
        path="/privacy"
        noIndex
      />
      <Header />

      <div className="box-content max-w-[80rem] px-6 md:px-[calc(18vw-10rem)] mx-auto mt-[4rem] mb-[8rem]">
        <header className="mb-[4rem] text-center">
          <h1 className="text-[3.4rem] md:text-[4.2rem] lg:text-[5rem] font-semibold tracking-[-0.01em] leading-[1.2] mb-[1rem]">
            Privacy Policy
          </h1>
        </header>

        <ArticleContent>
          <p>
            Tango Club Helsinki is committed to protecting your privacy. This
            Privacy Policy explains how we collect, use and protect your
            personal information when you visit our website, register for
            classes or events, rent our studio, or contact us.
          </p>

          <h2>Information We Collect</h2>

          <p>
            We only collect personal information that you voluntarily provide
            through our registration forms, contact forms or booking requests.
          </p>

          <ul>
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number (optional)</li>
            <li>Booking or registration details</li>
            <li>Any information you choose to include in your message</li>
          </ul>

          <h2>How We Use Your Information</h2>

          <p>Your information is used solely to:</p>

          <ul>
            <li>Process class and event registrations</li>
            <li>Manage studio rental requests</li>
            <li>Respond to your enquiries</li>
            <li>Communicate important information regarding your booking</li>
            <li>Comply with Finnish legal and accounting requirements</li>
          </ul>

          <h2>Legal Basis for Processing</h2>

          <p>
            We process your personal information in accordance with the EU
            General Data Protection Regulation (GDPR). Depending on the
            situation, processing is based on your consent, the performance of a
            contract, or our legitimate interest in operating Tango Club
            Helsinki.
          </p>

          <h2>Data Storage</h2>

          <p>
            Your information is stored securely and is accessible only to
            authorized personnel. We retain personal data only for as long as
            necessary to provide our services or comply with legal obligations.
          </p>

          <h2>Third-Party Services</h2>

          <p>
            We use trusted third-party services to operate our website and
            manage registrations and studio bookings. These may include hosting,
            database and email providers, Tally, Google Calendar, Google Maps
            and similar providers. These services process data according to
            their own privacy policies and applicable data protection laws.
          </p>

          <h2>Cookies</h2>

          <p>
            Our website may use essential cookies and anonymous analytics to
            improve your browsing experience. You can manage or disable cookies
            through your browser settings.
          </p>

          <h2>Your Rights</h2>

          <p>Under the GDPR, you have the right to:</p>

          <ul>
            <li>Access your personal data</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your data where applicable</li>
            <li>Restrict or object to certain processing</li>
            <li>Receive a copy of your personal data</li>
            <li>Withdraw consent at any time</li>
          </ul>

          <h2>Photography & Videos</h2>

          <p>
            Photos and videos may occasionally be taken during classes,
            workshops and events for promotional purposes. If you prefer not to
            appear in photographs or videos, please inform a member of our staff
            before the event.
          </p>

          <h2>Changes to This Policy</h2>

          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be published on this page together with the updated revision
            date.
          </p>

          <h2>Contact</h2>

          <p>
            If you have any questions regarding this Privacy Policy or your
            personal data, please contact us:
          </p>

          <ul>
            <li>Email: dancehelsinki1@gmail.com</li>
            <li>Location: Kuortaneenkatu 13B, 2nd floor, Helsinki, Finland</li>
          </ul>
        </ArticleContent>
      </div>

      <Footer />
    </div>
  );
};

export default Privacy;
