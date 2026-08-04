import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  to: string;
  children: ReactNode;
}

export default function EditorialLink({ to, children }: Props) {
  return (
    <Link
      to={to}
      className="
      inline-flex
      items-center
      gap-3
      font-medium
      text-[1.7rem]
      group/link
      "
    >
      {children}

      <span
        className="
        transition-transform
        duration-300
        group-hover/link:translate-x-2
        "
      >
        →
      </span>
    </Link>
  );
}
