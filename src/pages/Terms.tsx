import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { ArticleContent } from "@/components/ArticleComponents";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Terms & Conditions — Tango Club Helsinki"
        description="Terms and conditions of Tango Club Helsinki."
        path="/terms"
        noIndex
      />
      <Header />


      <div className="box-content max-w-[80rem] px-6 md:px-[calc(18vw-10rem)] mx-auto mt-[4rem] mb-[8rem]">
        <header className="mb-[4rem] text-center">
          <h1 className="text-[3.4rem] md:text-[4.2rem] lg:text-[5rem] font-semibold tracking-[-0.01em] leading-[1.2] mb-[1rem]">
            Terms & Conditions
          </h1>
        </header>

        <ArticleContent>
          <p>
            These Terms & Conditions govern participation in classes, workshops, private lessons, studio rentals and
            events organized by Tango Club Helsinki. By registering for any of our activities or using our website, you
            agree to these terms.
          </p>

          <h2>Registration</h2>

          <p>
            Registration for classes and events is completed through our online registration forms or booking system.
            Your place is confirmed once payment has been received unless otherwise agreed.
          </p>

          <h2>Payments</h2>

          <p>
            All prices are shown in euros (€) Payments may be made by bank transfer or through the payment methods
            specified for each event or course.
          </p>

          <h2>Cancellation Policy</h2>

          <ul>
            <li>Cancellations are non-refundable unless another participant can take your place.</li>

            <li>
              If Tango Club Helsinki cancels an event, participants will receive a full refund or the option to transfer
              their payment to another event.
            </li>
          </ul>

          <h2>Private Lessons & Studio Rental</h2>

          <p>
            Private lessons and studio bookings may be rescheduled with at least 24 hours' notice. Cancellations made
            less than 24 hours before the booking may be charged in full.
          </p>

          <h2>Participant Responsibility</h2>

          <p>
            Participants attend classes and events at their own risk. Tango Club Helsinki is not responsible for
            injuries, accidents, lost belongings or personal property during classes or events.
          </p>

          <p>
            Participants are expected to behave respectfully toward teachers, staff and fellow dancers. We reserve the
            right to refuse participation to anyone whose behaviour is disruptive or inappropriate.
          </p>

          <h2>Photography & Video</h2>

          <p>
            Photos and videos may occasionally be taken during classes, workshops and events for promotional purposes.
            If you prefer not to appear in photographs or videos, please inform the organizers before the event.
          </p>

          <h2>Website Content</h2>

          <p>
            All text, photographs, videos and other materials published on this website are the property of Tango Club
            Helsinki unless otherwise stated and may not be copied or reproduced without permission.
          </p>

          <h2>Privacy</h2>

          <p>
            Personal information submitted through our website is processed in accordance with our Privacy Policy and
            applicable Finnish and European Union data protection legislation (GDPR).
          </p>

          <h2>Applicable Law</h2>

          <p>
            These Terms & Conditions are governed by the laws of Finland. Any disputes arising from these terms shall be
            subject to the jurisdiction of the Finnish courts.
          </p>

          <h2>Contact</h2>

          <p>If you have any questions regarding these Terms & Conditions, please contact us at:</p>

          <ul>
            <li>Email: tangoclubhelsinki@gmail.com</li>
            <li>Location: Kuortaneenkatu 13B, 2nd floor, Helsinki, Finland</li>
          </ul>
        </ArticleContent>
      </div>

      <Footer />
    </div>
  );
};

export default Terms;
