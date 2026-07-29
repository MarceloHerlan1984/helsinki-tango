import type { SEOLandingPageProps } from "@/components/seo/SEOLandingPage";
import { seoLandingContent } from "./content";

/**
 * Central registry for SEO landing pages.
 *
 * Only routing + head metadata lives here. All page content
 * (sections, faq, benefits, stats, testimonials, teachers, cta,
 * gallery, article metadata, course schema, etc.) lives in
 * ./content/<slug>.ts and is merged in at read time.
 */

type SEOLandingMeta = {
  slug: string;
  title: string;
  subtitle?: string;
  seoTitle: string;
  metaDescription: string;
};

const relatedLinks = [
  { label: "Argentine Tango in Helsinki", href: "/argentine-tango-helsinki" },
  { label: "Tango Classes Helsinki", href: "/tango-classes-helsinki" },
  { label: "Beginner Tango Helsinki", href: "/beginner-tango-helsinki" },
  { label: "Private Tango Lessons", href: "/private-tango-lessons-helsinki" },
  { label: "Neotango Helsinki", href: "/neotango-helsinki" },
  { label: "Milonga Helsinki", href: "/milonga-helsinki" },
  { label: "Tango Barre", href: "/tango-barre-helsinki" },
  { label: "Wedding Dance Helsinki", href: "/wedding-dance-helsinki" },
  {
    label: "Corporate Tango Workshops",
    href: "/corporate-tango-workshops-helsinki",
  },
  { label: "Tango Festival Helsinki", href: "/tango-festival-helsinki" },
  { label: "Alejandro Herlan", href: "/alejandro-herlan" },
];

const coreInternalLinks = [
  { label: "Classes", href: "/classes" },
  { label: "Milongas", href: "/milongas" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function linksFor(slug: string) {
  const self = `/${slug}`;
  return [...coreInternalLinks, ...relatedLinks.filter((l) => l.href !== self)];
}

export const seoLandingPages: SEOLandingMeta[] = [
  {
    slug: "argentine-tango-helsinki",
    title: "Argentine Tango in Helsinki",
    subtitle: "Discover authentic Argentine tango in the heart of Helsinki.",
    seoTitle: "Argentine Tango in Helsinki — Classes, Milongas & Events",
    metaDescription:
      "Learn Argentine tango in Helsinki with Tango Club Helsinki. Weekly classes, milongas, workshops and festivals in a welcoming community.",
  },
  {
    slug: "tango-classes-helsinki",
    title: "Tango Classes in Helsinki",
    subtitle: "Weekly Argentine tango classes for every level.",
    seoTitle: "Tango Classes Helsinki — Weekly Argentine Tango Courses",
    metaDescription:
      "Argentine tango classes in Helsinki for beginners, intermediate and advanced dancers. Small groups, expert teachers, welcoming studio.",
  },
  {
    slug: "beginner-tango-helsinki",
    title: "Beginner Tango in Helsinki",
    subtitle: "Start your tango journey — no partner or experience needed.",
    seoTitle: "Beginner Tango Helsinki — Try-out Classes & Intensives",
    metaDescription:
      "Beginner-friendly Argentine tango in Helsinki. Try-out classes, weekend intensives and a weekly beginner course. No partner required.",
  },
  {
    slug: "private-tango-lessons-helsinki",
    title: "Private Tango Lessons in Helsinki",
    subtitle: "One-on-one Argentine tango coaching tailored to your goals.",
    seoTitle: "Private Tango Lessons Helsinki — 1:1 Coaching",
    metaDescription:
      "Private Argentine tango lessons in Helsinki for individuals and couples. Personalized coaching for beginners to advanced dancers.",
  },
  {
    slug: "neotango-helsinki",
    title: "Neotango in Helsinki",
    subtitle: "Modern tango, alternative music, open embrace and creativity.",
    seoTitle: "Neotango Helsinki — Classes, Workshops & Neolongas",
    metaDescription:
      "Neotango classes, workshops and neolongas in Helsinki. Explore tango to non-traditional music with an open, creative community.",
  },
  {
    slug: "milonga-helsinki",
    title: "Milongas in Helsinki",
    subtitle: "Where the Helsinki tango community dances.",
    seoTitle: "Milonga Helsinki — Weekly Milongas & Tango Dance Nights",
    metaDescription:
      "Weekly milongas and tango dance nights in Helsinki. Traditional and neotango milongas hosted by Tango Club Helsinki.",
  },
  {
    slug: "tango-barre-helsinki",
    title: "Tango Barre in Helsinki",
    subtitle: "Barre-inspired training designed for tango dancers.",
    seoTitle: "Tango Barre Helsinki — Technique & Conditioning for Dancers",
    metaDescription:
      "Tango Barre classes in Helsinki combine barre technique with tango-specific conditioning to improve posture, balance and musicality.",
  },
  {
    slug: "wedding-dance-helsinki",
    title: "Wedding Dance Lessons in Helsinki",
    subtitle: "Learn a beautiful first dance — tango or any style.",
    seoTitle: "Wedding Dance Lessons Helsinki — First Dance Choreography",
    metaDescription:
      "Wedding dance lessons and first-dance choreography in Helsinki. Private sessions for couples in Argentine tango and other styles.",
  },
  {
    slug: "corporate-tango-workshops-helsinki",
    title: "Corporate Tango Workshops in Helsinki",
    subtitle: "Team-building through connection, listening and movement.",
    seoTitle: "Corporate Tango Workshops Helsinki — Team Building Events",
    metaDescription:
      "Corporate Argentine tango workshops in Helsinki. Fun, memorable team-building focused on trust, communication and connection.",
  },
  {
    slug: "tango-festival-helsinki",
    title: "Tango Festival in Helsinki",
    subtitle: "International tango festivals hosted in Helsinki.",
    seoTitle: "Tango Festival Helsinki — Neotango & Argentine Tango Festivals",
    metaDescription:
      "International Argentine tango and neotango festivals in Helsinki. Workshops, milongas and shows with world-class teachers and DJs.",
  },
  {
    slug: "alejandro-herlan",
    title: "Alejandro Herlan",
    subtitle:
      "Argentine Tango Teacher, Performer & Founder of Tango Club Helsinki",
    seoTitle:
      "Alejandro Herlan | Argentine Tango Teacher in Helsinki | Tango Club Helsinki",
    metaDescription:
      "Meet Alejandro Herlan, an Argentine Tango teacher from Buenos Aires and founder of Tango Club Helsinki. Discover his international career, weekly tango classes, private lessons, festivals and workshops in Helsinki.",
  },
];

export function getSEOLandingConfig(slug: string): SEOLandingPageProps | null {
  const cfg = seoLandingPages.find((c) => c.slug === slug);
  if (!cfg) return null;
  const content = seoLandingContent[slug] ?? {};
  return {
    title: cfg.title,
    subtitle: cfg.subtitle,
    seoTitle: cfg.seoTitle,
    metaDescription: cfg.metaDescription,
    canonicalPath: `/${cfg.slug}`,
    internalLinks: linksFor(cfg.slug),
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: cfg.title, href: `/${cfg.slug}` },
    ],
    sections: content.sections ?? [],
    faq: content.faq ?? [],
    ...content,
  };
}

export const seoLandingSlugs = seoLandingPages.map((c) => c.slug);
