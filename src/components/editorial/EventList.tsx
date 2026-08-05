import EditorialCard from "@/components/editorial/EditorialCard";

interface EventListProps {
  level?: "beginner" | "intermediate" | "advanced" | "all";
  eventType?:
    | "try-out"
    | "course"
    | "intensive"
    | "workshop"
    | "milonga"
    | "festival";
  limit?: number;
  title?: string;
}

export default function EventList({
  level = "all",
  eventType,
  limit,
  title,
}: EventListProps) {
  return (
    <section>
      {title && <h2 className="mb-8 text-[3.6rem] font-semibold">{title}</h2>}

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Aquí irán las cards obtenidas desde Sanity */}
      </div>
    </section>
  );
}
