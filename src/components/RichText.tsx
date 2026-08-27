import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/lib/sanity";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-[1.8rem] leading-[1.8] text-foreground/90 mb-4">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h3 className="text-[2.4rem] font-semibold mt-8 mb-4">{children}</h3>
    ),
    h3: ({ children }) => (
      <h4 className="text-[2rem] font-semibold mt-6 mb-3">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-border pl-6 italic text-[1.8rem] text-muted-foreground my-6">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-8 space-y-2 text-[1.8rem] leading-[1.7] text-foreground/90 mb-4">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-8 space-y-2 text-[1.8rem] leading-[1.7] text-foreground/90 mb-4">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:opacity-70"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      if (!value) return null;
      try {
        return (
          <img loading="lazy"
            src={urlFor(value).width(1200).url()}
            alt=""
            className="w-full rounded-[var(--radius)] my-6"
          />
        );
      } catch {
        return null;
      }
    },
  },
};

export default function RichText({ value }: { value: unknown }) {
  if (!value || !Array.isArray(value) || value.length === 0) return null;
  return <PortableText value={value as never} components={components} />;
}
