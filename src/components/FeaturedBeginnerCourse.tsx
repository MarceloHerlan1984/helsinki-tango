import Section from "@/components/Section";
import BookingButton from "@/components/BookingButton";
import EditorialCard from "@/components/editorial/EditorialCard";
import { BOOKING_SERVICES } from "@/config/booking";
import { beginnerCourse } from "@/data/beginnerCourse";

const sectionTitle =
  "text-[hsl(var(--editorial-text))] w-full mb-12 pb-6 border-b border-border text-left text-[3.6rem] md:text-[4rem] font-semibold leading-[1.2] tracking-[-0.01em]";

export default function FeaturedBeginnerCourse() {
  return (
    <Section>
      <div className="w-full text-left">
        <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
          Featured Beginner Course
        </p>
        <h2 className={sectionTitle}>{beginnerCourse.title}</h2>
        <p className="max-w-[80rem] text-[1.8rem] leading-[1.9] text-muted-foreground mb-12">
          {beginnerCourse.duration}. {beginnerCourse.requirement}. Our goal is
          for you to {beginnerCourse.goal.toLowerCase()}. The course includes{" "}
          {beginnerCourse.includes.toLowerCase()}.
        </p>
      </div>

      <div className="grid w-full gap-8 lg:grid-cols-2 text-left">
        {beginnerCourse.groups.map((group) => (
          <EditorialCard key={group.label}>
            <p className="text-[1.3rem] uppercase tracking-[0.25rem] text-muted-foreground mb-4">
              {group.label}
            </p>
            <h3 className="text-[2.8rem] font-semibold leading-[1.2] mb-5">
              {group.day} · {group.time}
            </h3>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-2">
              Starts {group.startLabel}
            </p>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-8">
              Last class {group.lastClassLabel}
            </p>
            <p className="text-[2rem] font-semibold mb-2">
              Early bird €{beginnerCourse.earlyBirdPrice} (€
              {beginnerCourse.earlyBirdPricePerClass} per class)
            </p>
            <p className="text-[1.6rem] leading-[1.8] text-muted-foreground mb-2">
              Register by {group.earlyBirdDeadline}
            </p>
            <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
              Regular price €{beginnerCourse.regularPrice}
            </p>
            <BookingButton
              service={BOOKING_SERVICES.beginnerCourse}
              eventTitle={`${beginnerCourse.title} (${group.day})`}
              eventDate={group.startLabel}
              eventTime={group.time}
              eventId={`beginner-course-${group.day.toLowerCase()}`}
              price={`Early bird €${beginnerCourse.earlyBirdPrice} until ${group.earlyBirdDeadline}, then €${beginnerCourse.regularPrice}`}
              description={`${group.day} ${group.time}, starts ${group.startLabel}. Complete the form below to register.`}
              className="mt-8 w-full sm:w-auto px-8 border-foreground bg-foreground text-background hover:bg-foreground hover:opacity-90 transition-opacity"
            >
              Register – {group.day}
            </BookingButton>
          </EditorialCard>
        ))}
      </div>

      <div className="grid w-full gap-8 lg:grid-cols-2 text-left mt-8">
        <EditorialCard>
          <h3 className="text-[2.8rem] font-semibold leading-[1.2] mb-6">
            What You Will Learn
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-[1.7rem] leading-[1.8] text-muted-foreground marker:text-foreground">
            {beginnerCourse.curriculum.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mt-8">
            Goal: {beginnerCourse.goal}.
          </p>
        </EditorialCard>

        <EditorialCard>
          <h3 className="text-[2.8rem] font-semibold leading-[1.2] mb-6">
            Course Details
          </h3>
          <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-6">
            Includes {beginnerCourse.includes.toLowerCase()}.
          </p>
          <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-2">
            Registration
          </p>
          <a
            href={`mailto:${beginnerCourse.registrationEmail}`}
            className="inline-block text-[1.7rem] leading-[1.8] font-medium break-all mb-6 hover:underline"
          >
            {beginnerCourse.registrationEmail}
          </a>
          <p className="text-[1.7rem] leading-[1.8] text-muted-foreground mb-2">
            Location
          </p>
          <p className="text-[1.7rem] leading-[1.8] text-muted-foreground">
            {beginnerCourse.location}
          </p>
        </EditorialCard>
      </div>
    </Section>
  );
}
