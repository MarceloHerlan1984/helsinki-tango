import AddToCalendarMenu from "@/components/AddToCalendarMenu";
import InviteFriend from "@/components/InviteFriend";
import { fromHelsinki } from "@/lib/helsinkiTime";
import { siteUrl } from "@/lib/calendarLinks";

interface MilongaCardActionsProps {
  slug: string;
  title: string;
  date: string;
  startTime?: string | null;
  endTime?: string | null;
  location?: string | null;
  className?: string;
}

const clock = (value: string | null | undefined, fallback: number) => {
  const [h, m] = (value ?? "").split(":").map(Number);
  return [Number.isFinite(h) ? h : fallback, Number.isFinite(m) ? m : 0] as const;
};

/** Small calendar and share icons under a milonga in a list. */
export default function MilongaCardActions({
  slug,
  title,
  date,
  startTime,
  endTime,
  location,
  className,
}: MilongaCardActionsProps) {
  const start = fromHelsinki(date, ...clock(startTime, 20));
  let end: Date | undefined;
  if (endTime) {
    end = fromHelsinki(date, ...clock(endTime, 0));
    if (end <= start) end.setDate(end.getDate() + 1);
  }
  const url = siteUrl(`/milongas/${slug}`);

  return (
    <div className={`flex items-center gap-3 ${className ?? ""}`}>
      <AddToCalendarMenu
        variant="icon"
        event={{
          title,
          location: location ?? "Tango Club Helsinki",
          start,
          end,
          defaultDurationMinutes: 240,
          url,
        }}
      />
      <InviteFriend variant="compact" url={url} title={title} />
    </div>
  );
}
