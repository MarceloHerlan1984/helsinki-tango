import WeeklyClassSlot from "@/components/WeeklyClassSlot";
import type { DanceClass } from "@/data/classes";

interface WeeklyScheduleProps {
  classes: DanceClass[];
  registerLabel: string;
}

/** Weekly timetable, one column per day, with a register button per class. */
export default function WeeklySchedule({
  classes,
  registerLabel,
}: WeeklyScheduleProps) {
  const weekdays = [...new Set(classes.map(({ weekday }) => weekday))];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mt-10">
      {weekdays.map((weekday) => (
        <div
          key={weekday}
          className="rounded-[2rem] border border-border p-10 bg-card"
        >
          <h3 className="text-[3.2rem] font-semibold mb-10 text-center leading-[1.2]">
            {weekday}
          </h3>

          <div className="space-y-6">
            {classes
              .filter((danceClass) => danceClass.weekday === weekday)
              .map((danceClass) => (
                <WeeklyClassSlot
                  key={danceClass.id}
                  danceClass={danceClass}
                  registerLabel={registerLabel}
                />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
