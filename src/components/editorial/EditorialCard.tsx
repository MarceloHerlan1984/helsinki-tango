import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface EditorialCardProps {
  children: ReactNode;
  className?: string;
}

export default function EditorialCard({
  children,
  className,
}: EditorialCardProps) {
  return (
    <div
      className={cn(
        `
        group
        relative
        overflow-hidden
        rounded-[var(--radius)]
        border
        border-border
        bg-background
        p-10

        transition-all
        duration-500
        ease-out

        hover:-translate-y-2
        hover:border-[hsl(var(--editorial-text))]
        hover:shadow-[0_30px_80px_rgba(0,0,0,0.08)]
        `,
        className,
      )}
    >
      {/* Animated top line */}

      <div
        className="
        absolute
        top-0
        left-0
        h-[2px]
        w-0
        bg-[hsl(var(--editorial-text))]
        transition-all
        duration-500
        group-hover:w-full
        "
      />

      {children}
    </div>
  );
}
