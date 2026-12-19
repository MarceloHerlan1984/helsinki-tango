import { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Section whose text opens on tap. The text stays in the page for search engines. */
export default function CollapsibleSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="relative w-full px-6 md:px-[calc(18vw-10rem)]">
      <details className="group max-w-[138rem] mx-auto border-b border-border text-left">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-8 [&::-webkit-details-marker]:hidden">
          <h2 className="text-[2.2rem] md:text-[2.8rem] font-semibold leading-[1.3]">
            {title}
          </h2>
          <ChevronDown
            size={24}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-open:rotate-180"
          />
        </summary>
        <div className="pt-4 pb-16">{children}</div>
      </details>
    </section>
  );
}
