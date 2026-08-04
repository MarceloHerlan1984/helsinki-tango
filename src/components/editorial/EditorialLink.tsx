import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  /** Internal route. Ignored when `href` is provided. */
  to?: string;
  /** External URL — renders an anchor opening in a new tab. */
  href?: string;
  children: ReactNode;
  className?: string;
}

const baseClasses = `
  inline-flex
  items-center
  gap-3
  font-medium
  text-[1.7rem]
  group/link
`;

export default function EditorialLink({ to, href, children, className }: Props) {
  const inner = (
    <>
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
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} ${className ?? ""}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link to={to ?? "#"} className={`${baseClasses} ${className ?? ""}`}>
      {inner}
    </Link>
  );
}
