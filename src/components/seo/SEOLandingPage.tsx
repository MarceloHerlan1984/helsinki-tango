import { ReactNode, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import AppearOnScroll from "@/components/AppearOnScroll";
import SEO from "@/components/SEO";
import { ExternalLink } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  sanityClient,
  eventsQuery,
  type SanityEvent,
  urlFor,
} from "@/lib/sanity";
import { Clock, Calendar as CalendarIcon, Star, Quote } from "lucide-react";
import heroImage from "/classes/g3.jpg";

/* ---------------- Types ---------------- */

export type FAQItem = { question: string; answer: string };

export type CountryItem = {
  name: string;
  code?: string; // FI, AR, EE...
};

export type AchievementItem = {
  year?: string;
  title: string;
  description?: string;
  location?: string;
  image?: string;
  href?: string;
};
export type CTA = {
  label: string;
  href: string;
  external?: boolean;
};
export type CollaborationItem = {
  name: string;
  role?: string;
  description?: string;
  image?: string;
  href?: string;
};

export type InternalLink = {
  label: string;
  href: string;
  description?: string;
};

export type ContentSection = {
  /** Used for H2 + auto-generated Table of Contents anchor */
  heading: string;
  /** Optional stable id override; otherwise slugified from heading */
  id?: string;
  body?: ReactNode;
  /** Reserved slot for future Sanity portable-text or media blocks */
  slot?: ReactNode;
};

export type BreadcrumbItem = { name: string; href: string };

export type BenefitItem = {
  title: string;
  description?: string;
  icon?: ReactNode;
};

export type StatItem = {
  value: string; // e.g. "10+"
  label: string; // e.g. "years teaching"
};

export type Testimonial = {
  quote: string;
  author: string;
  role?: string;
  rating?: number;
  image?: string;
  verified?: boolean;
  source?: "Google" | "Facebook";
  date?: string;
  href?: string;
};

export type TeacherItem = {
  name: string;
  role?: string;
  bio?: string;
  image?: string;
  href?: string;
};

export type ClassItem = {
  title: string;
  schedule?: string;
  level?: string;
  href?: string;
  image?: string;
};

export type GalleryImage = {
  src: string;
  alt?: string;
};

export type ArticleItem = {
  title: string;
  href: string;
  excerpt?: string;
  image?: string;
  date?: string;
};

export type AuthorInfo = {
  name: string;
  role?: string;
  bio?: string;
  image?: string;
};

export type SEOLandingPageProps = {
  // Head / SEO
  seoTitle: string;
  metaDescription: string;
  canonicalPath: string;
  heroImage?: string;
  extraJsonLd?: Record<string, any> | Record<string, any>[];

  // Visible content
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];

  // Long-form
  sections?: ContentSection[];
  faq?: FAQItem[];

  // Meta chips
  lastUpdated?: string; // ISO or human-friendly
  readingTimeMinutes?: number; // override auto-estimate
  author?: AuthorInfo;

  // Reusable modular sections (all optional)
  benefits?: BenefitItem[];
  stats?: StatItem[];
  achievements?: AchievementItem[];
  countries?: CountryItem[];

  testimonials?: Testimonial[];

  teachers?: TeacherItem[];
  classes?: ClassItem[];
  showUpcomingEvents?: boolean; // pulls from Sanity
  upcomingEventsLimit?: number;
  gallery?: GalleryImage[];
  youtubeId?: string; // e.g. "dQw4w9WgXcQ"
  videoTitle?: string;
  articles?: ArticleItem[];
  collaborations?: CollaborationItem[];
  relatedPages?: InternalLink[];

  // CTA
  cta?: {
    heading?: string;
    body?: string;
    primary?: CTA;
    secondary?: CTA;
  };

  // Internal linking
  internalLinks?: InternalLink[];

  // Course schema data
  course?: {
    name: string;
    description: string;
    provider?: string;
  };
};

/* ---------------- Constants ---------------- */

const SITE_URL = "https://www.tangoclubhelsinki.com";
const ORG_NAME = "Tango Club Helsinki";

const defaultInternalLinks: InternalLink[] = [
  { label: "Classes", href: "/classes" },
  { label: "Milongas", href: "/milongas" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* ---------------- Helpers ---------------- */

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function estimateReadingMinutes(sections: ContentSection[]): number {
  const text = sections
    .map((s) => (typeof s.body === "string" ? s.body : ""))
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 220));
  return mins;
}

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* ---------------- Reading Progress ---------------- */

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      setProgress(height > 0 ? (scrolled / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-foreground transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* ---------------- Main component ---------------- */

export default function SEOLandingPage(props: SEOLandingPageProps) {
  const {
    seoTitle,
    metaDescription,
    canonicalPath,
    heroImage,
    extraJsonLd,
    title,
    subtitle,
    breadcrumbs,
    sections = [],
    faq = [],
    lastUpdated,
    readingTimeMinutes,
    author,
    benefits,
    stats,
    testimonials,
    teachers,
    classes,
    showUpcomingEvents,
    upcomingEventsLimit = 3,
    gallery,
    youtubeId,
    videoTitle,
    articles,
    relatedPages,
    cta,
    internalLinks,
    course,
    countries,
    achievements,
  } = props;

  const url = `${SITE_URL}${canonicalPath}`;

  const crumbs: BreadcrumbItem[] = breadcrumbs ?? [
    { name: "Home", href: "/" },
    { name: title, href: canonicalPath },
  ];

  const links = internalLinks ?? defaultInternalLinks;

  const sectionsWithIds = useMemo(
    () =>
      sections.map((s) => ({
        ...s,
        id: s.id ?? slugify(s.heading),
      })),
    [sections],
  );

  const readingMinutes = readingTimeMinutes ?? estimateReadingMinutes(sections);

  /* ---------------- JSON-LD ---------------- */
  const jsonLd: Record<string, any>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.href}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: ORG_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/footerimage.png`,
      sameAs: [
        "https://www.instagram.com/neotangohelsinki/",
        "https://www.facebook.com/TangoClubHki/",
        "https://www.youtube.com/@neotangohelsinki",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: ORG_NAME,
      url: SITE_URL,
      image: heroImage
        ? heroImage.startsWith("http")
          ? heroImage
          : `${SITE_URL}${heroImage}`
        : undefined,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Helsinki",
        addressCountry: "FI",
      },
    },
  ];

  if (faq.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  if (course) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "Course",
      name: course.name,
      description: course.description,
      provider: {
        "@type": "Organization",
        name: course.provider ?? ORG_NAME,
        sameAs: SITE_URL,
      },
    });
  }

  // Article schema (long-form) when author or lastUpdated provided
  if (author || lastUpdated) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description: metaDescription,
      image: heroImage
        ? heroImage.startsWith("http")
          ? heroImage
          : `${SITE_URL}${heroImage}`
        : undefined,
      dateModified: lastUpdated,
      author: author
        ? { "@type": "Person", name: author.name }
        : { "@type": "Organization", name: ORG_NAME },
      publisher: {
        "@type": "Organization",
        name: ORG_NAME,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/footerimage.png`,
        },
      },
      mainEntityOfPage: url,
    });
  }

  if (extraJsonLd) {
    if (Array.isArray(extraJsonLd)) jsonLd.push(...extraJsonLd);
    else jsonLd.push(extraJsonLd);
  }

  const hasSidebarCTA = Boolean(cta && (cta.primary || cta.secondary));

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={seoTitle}
        description={metaDescription}
        path={canonicalPath}
        image={heroImage}
        jsonLd={jsonLd}
      />
      <ReadingProgress />
      <Header />

      <main>
        {/* Hero */}
        <Section className="pt-32 md:pt-40">
          <AppearOnScroll>
            <div className="w-full flex flex-col items-center">
              <nav
                aria-label="Breadcrumb"
                className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground mb-6"
              >
                {crumbs.map((c, i) => (
                  <span key={c.href}>
                    {i > 0 && <span className="mx-2">/</span>}
                    {i < crumbs.length - 1 ? (
                      <Link
                        to={c.href}
                        className="hover:text-foreground transition-colors"
                      >
                        {c.name}
                      </Link>
                    ) : (
                      <span className="text-foreground">{c.name}</span>
                    )}
                  </span>
                ))}
              </nav>

              <h1 className="text-[3.6rem] md:text-[5.6rem] lg:text-[6.4rem] font-serif leading-[1.05] tracking-tight text-center max-w-[110rem]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-6 text-[1.6rem] md:text-[1.8rem] text-muted-foreground max-w-[70rem] text-center">
                  {subtitle}
                </p>
              )}

              {/* Meta chips */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[1.2rem] uppercase tracking-[0.18em] text-muted-foreground">
                {readingMinutes > 0 && (
                  <span className="inline-flex items-center gap-2">
                    <Clock size={14} />
                    {readingMinutes} min read
                  </span>
                )}
                {lastUpdated && (
                  <span className="inline-flex items-center gap-2">
                    <CalendarIcon size={14} />
                    Updated {formatDate(lastUpdated)}
                  </span>
                )}
                {author && (
                  <span className="inline-flex items-center gap-2">
                    By {author.name}
                  </span>
                )}
              </div>
            </div>
          </AppearOnScroll>

          <AppearOnScroll className="w-full mt-12">
            {heroImage ? (
              <img
                src={heroImage}
                alt={title}
                loading="eager"
                decoding="async"
                className="w-full rounded-[var(--radius)] object-contain"
                style={{ aspectRatio: "4/5" }}
              />
            ) : (
              <ImagePlaceholder label={`${title} — hero image`} />
            )}
          </AppearOnScroll>
        </Section>

        {/* Body + sticky CTA rail */}
        <Section>
          <div
            className={`w-full max-w-[120rem] grid gap-16 ${hasSidebarCTA ? "lg:grid-cols-[minmax(0,1fr)_32rem]" : ""}`}
          >
            <div className="min-w-0 flex flex-col gap-16 md:gap-24">
              {/* Table of Contents */}
              {sectionsWithIds.length > 2 && (
                <AppearOnScroll>
                  <nav
                    aria-label="Table of contents"
                    className="border border-border rounded-[var(--radius)] p-6 md:p-8 bg-muted/20"
                  >
                    <h2 className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground mb-4">
                      On this page
                    </h2>
                    <ol className="flex flex-col gap-2">
                      {sectionsWithIds.map((s, i) => (
                        <li key={s.id}>
                          <a
                            href={`#${s.id}`}
                            className="text-[1.5rem] md:text-[1.6rem] hover:text-foreground text-muted-foreground transition-colors"
                          >
                            <span className="text-muted-foreground/60 mr-3">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {s.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </AppearOnScroll>
              )}

              {/* Content sections */}
              {sectionsWithIds.map((s) => (
                <AppearOnScroll key={s.id}>
                  <section id={s.id} className="scroll-mt-32">
                    <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-6">
                      {s.heading}
                    </h2>
                    {s.body && (
                      <div className="text-[1.6rem] md:text-[1.8rem] text-muted-foreground leading-relaxed">
                        {s.body}
                      </div>
                    )}
                    {s.slot}
                  </section>
                </AppearOnScroll>
              ))}
            </div>

            {/* Sticky desktop CTA */}
            {hasSidebarCTA && (
              <aside className="hidden lg:block">
                <div className="sticky top-32 border border-border rounded-[var(--radius)] p-8 bg-muted/20">
                  {cta!.heading && (
                    <h3 className="text-[2rem] font-serif leading-tight mb-3">
                      {cta!.heading}
                    </h3>
                  )}
                  {cta!.body && (
                    <p className="text-[1.4rem] text-muted-foreground mb-6 leading-relaxed">
                      {cta!.body}
                    </p>
                  )}
                  <div className="flex flex-col gap-3">
                    {cta!.primary && (
                      <CTAButton
                        cta={cta!.primary}
                        variant="primary"
                        fullWidth
                      />
                    )}
                    {cta!.secondary && (
                      <CTAButton
                        cta={cta!.secondary}
                        variant="secondary"
                        fullWidth
                      />
                    )}
                  </div>
                </div>
              </aside>
            )}
          </div>
        </Section>

        {/* Benefits Grid */}
        {benefits && benefits.length > 0 && (
          <BenefitsSection benefits={benefits} />
        )}

        {/* Stats */}
        {stats && stats.length > 0 && <StatsSection stats={stats} />}

        {/* Countries */}
        {countries && countries.length > 0 && (
          <CountriesSection countries={countries} />
        )}

        {/* Achievements */}
        {achievements && achievements.length > 0 && (
          <AchievementsSection achievements={achievements} />
        )}

        {/* YouTube video */}
        {youtubeId && (
          <VideoSection youtubeId={youtubeId} title={videoTitle ?? title} />
        )}

        {/* Teachers */}
        {teachers && teachers.length > 0 && (
          <TeachersSection teachers={teachers} />
        )}

        {/* Upcoming Classes */}
        {classes && classes.length > 0 && <ClassesSection classes={classes} />}

        {/* Upcoming Events (Sanity) */}
        {showUpcomingEvents && (
          <UpcomingEventsSection limit={upcomingEventsLimit} />
        )}

        {/* Gallery */}
        {gallery && gallery.length > 0 && <GallerySection images={gallery} />}

        {/* Testimonials */}
        {testimonials && testimonials.length > 0 && (
          <TestimonialsSection items={testimonials} />
        )}

        {/* Author */}
        {author && <AuthorSection author={author} />}

        {/* Mid CTA (before FAQ) */}
        {cta && (cta.primary || cta.secondary) && (
          <CTASection cta={cta} eyebrow="Ready to start?" />
        )}

        {/* FAQ */}
        {faq.length > 0 && (
          <Section>
            <AppearOnScroll className="w-full max-w-[90rem]">
              <div>
                <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-10">
                  Frequently asked questions
                </h2>
                <div className="flex flex-col gap-6">
                  {faq.map((f, i) => (
                    <div
                      key={i}
                      className="border border-border rounded-[var(--radius)] p-6 md:p-8"
                    >
                      <h3 className="text-[1.8rem] md:text-[2rem] font-medium mb-3">
                        {f.question}
                      </h3>
                      <p className="text-[1.5rem] md:text-[1.6rem] text-muted-foreground leading-relaxed">
                        {f.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </AppearOnScroll>
          </Section>
        )}

        {/* Related Articles */}
        {articles && articles.length > 0 && (
          <ArticlesSection articles={articles} />
        )}

        {/* Related Landing Pages */}
        {relatedPages && relatedPages.length > 0 && (
          <RelatedPagesSection pages={relatedPages} />
        )}

        {/* Internal links */}
        {links.length > 0 && (
          <Section>
            <AppearOnScroll className="w-full max-w-[90rem]">
              <div>
                <h2 className="text-[2rem] md:text-[2.4rem] font-serif mb-6">
                  Explore more
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {links.map((l) => (
                    <Link
                      key={l.href}
                      to={l.href}
                      className="border border-border rounded-[var(--radius)] p-5 hover:bg-muted/40 transition-colors"
                    >
                      <div className="text-[1.6rem] font-medium">{l.label}</div>
                      {l.description && (
                        <div className="text-[1.3rem] text-muted-foreground mt-1">
                          {l.description}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </AppearOnScroll>
          </Section>
        )}
      </main>

      <Footer />
    </div>
  );
}

/* ---------------- Sub-sections ---------------- */

function BenefitsSection({ benefits }: { benefits: BenefitItem[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div>
          <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-10 text-center">
            Why choose us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="border border-border rounded-[var(--radius)] p-8 hover:bg-muted/30 transition-colors"
              >
                {b.icon && <div className="mb-4 text-foreground">{b.icon}</div>}
                <h3 className="text-[1.8rem] md:text-[2rem] font-medium mb-3">
                  {b.title}
                </h3>
                {b.description && (
                  <p className="text-[1.5rem] text-muted-foreground leading-relaxed">
                    {b.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function CountriesSection({ countries }: { countries: CountryItem[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <>
          <h2 className="text-center mb-10">
            International Teaching Experience
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {countries.map((country) => (
              <span
                key={country.name}
                className="rounded-full border border-border px-5 py-2 text-sm"
              >
                {country.code && `${country.code} · `}
                {country.name}
              </span>
            ))}
          </div>
        </>
      </AppearOnScroll>
    </Section>
  );
}

function AchievementsSection({
  achievements,
}: {
  achievements: AchievementItem[];
}) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-5xl">
        <>
          <h2 className="mb-10">Career Highlights</h2>

          <div className="space-y-8">
            {achievements.map((item, index) => (
              <div key={index} className="border-l-2 border-primary pl-6">
                {item.year && (
                  <div className="text-sm uppercase tracking-widest text-muted-foreground">
                    {item.year}
                  </div>
                )}

                <h3 className="mt-2 text-2xl font-semibold">{item.title}</h3>

                {item.description && (
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      </AppearOnScroll>
    </Section>
  );
}

function StatsSection({ stats }: { stats: StatItem[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div className="border-y border-border py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-[4rem] md:text-[5.6rem] font-serif leading-none">
                  {s.value}
                </div>
                <div className="mt-3 text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function VideoSection({
  youtubeId,
  title,
}: {
  youtubeId: string;
  title: string;
}) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div
          className="w-full rounded-[var(--radius)] overflow-hidden border border-border"
          style={{ aspectRatio: "16/9" }}
        >
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="w-full h-full"
          />
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function TeachersSection({ teachers }: { teachers: TeacherItem[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div>
          <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-10 text-center">
            Meet the teachers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teachers.map((t, i) => {
              const inner = (
                <div className="flex flex-col items-center text-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden bg-muted/40 border border-border mb-5">
                    {t.image ? (
                      <img
                        src={t.image}
                        alt={t.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full" />
                    )}
                  </div>
                  <h3 className="text-[1.8rem] md:text-[2rem] font-medium">
                    {t.name}
                  </h3>
                  {t.role && (
                    <p className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground mt-1">
                      {t.role}
                    </p>
                  )}
                  {t.bio && (
                    <p className="text-[1.4rem] text-muted-foreground mt-4 leading-relaxed max-w-[36rem]">
                      {t.bio}
                    </p>
                  )}
                </div>
              );
              return t.href ? (
                <Link key={i} to={t.href}>
                  {inner}
                </Link>
              ) : (
                <div key={i}>{inner}</div>
              );
            })}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function ClassesSection({ classes }: { classes: ClassItem[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div>
          <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-10 text-center">
            Upcoming classes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((c, i) => {
              const inner = (
                <div className="border border-border rounded-[var(--radius)] overflow-hidden hover:bg-muted/30 transition-colors h-full">
                  {c.image && (
                    <img
                      src={c.image}
                      alt={c.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full object-cover"
                      style={{ aspectRatio: "4/3" }}
                    />
                  )}
                  <div className="p-6">
                    {c.level && (
                      <div className="text-[1.1rem] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        {c.level}
                      </div>
                    )}
                    <h3 className="text-[1.8rem] font-medium mb-2">
                      {c.title}
                    </h3>
                    {c.schedule && (
                      <p className="text-[1.4rem] text-muted-foreground">
                        {c.schedule}
                      </p>
                    )}
                  </div>
                </div>
              );
              return c.href ? (
                <Link key={i} to={c.href} className="block h-full">
                  {inner}
                </Link>
              ) : (
                <div key={i}>{inner}</div>
              );
            })}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function UpcomingEventsSection({ limit }: { limit: number }) {
  const { data } = useQuery({
    queryKey: ["seo-upcoming-events"],
    enabled: Boolean(sanityClient),
    queryFn: async () => {
      if (!sanityClient) return [] as SanityEvent[];
      return sanityClient.fetch<SanityEvent[]>(eventsQuery);
    },
  });

  const now = Date.now();
  const items = (data ?? [])
    .filter((e) => e.startDate && new Date(e.startDate).getTime() >= now)
    .slice(0, limit);

  if (items.length === 0) return null;

  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div>
          <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-10 text-center">
            Upcoming events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((e) => (
              <Link
                key={e._id}
                to={`/events/${e._id}`}
                className="block border border-border rounded-[var(--radius)] overflow-hidden hover:bg-muted/30 transition-colors"
              >
                {e.coverImage && (
                  <img
                    src={urlFor(e.coverImage)
                      .width(1200)
                      .fit("max")
                      .auto("format")
                      .url()}
                    alt={e.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover"
                    style={{ aspectRatio: "16/9" }}
                  />
                )}
                <div className="p-6">
                  <div className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    {formatDate(e.startDate)}
                  </div>
                  <h3 className="text-[1.8rem] font-medium">{e.title}</h3>
                  {e.shortDescription && (
                    <p className="text-[1.4rem] text-muted-foreground mt-2 leading-relaxed">
                      {e.shortDescription}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/events"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-border text-[1.5rem] font-medium hover:bg-muted/40 transition-colors"
            >
              View all events
            </Link>
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function GallerySection({ images }: { images: GalleryImage[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div>
          <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-10 text-center">
            Gallery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {images.map((img, i) => (
              <img
                key={i}
                src={img.src}
                alt={img.alt ?? ""}
                loading="lazy"
                decoding="async"
                className="w-full object-cover rounded-[var(--radius)]"
                style={{ aspectRatio: "1/1" }}
              />
            ))}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function TestimonialsSection({ items }: { items: Testimonial[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div>
          <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-10 text-center">
            What our students say
          </h2>
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {items.map((t, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                  <div className="h-full border border-border rounded-[var(--radius)] p-8 flex flex-col">
                    <Quote className="text-muted-foreground mb-4" size={24} />
                    <p className="text-[1.5rem] md:text-[1.6rem] leading-relaxed flex-1">
                      {t.quote}
                    </p>
                    {typeof t.rating === "number" && (
                      <div
                        className="flex gap-1 mt-6"
                        aria-label={`Rated ${t.rating} out of 5`}
                      >
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star
                            key={s}
                            size={14}
                            className={
                              s < (t.rating ?? 0)
                                ? "fill-foreground text-foreground"
                                : "text-muted-foreground/40"
                            }
                          />
                        ))}
                      </div>
                    )}
                    <div className="mt-4 flex items-center gap-3">
                      {t.image && (
                        <img
                          src={t.image}
                          alt={t.author}
                          loading="lazy"
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      )}

                      <div className="flex-1">
                        <div className="text-[1.4rem] font-medium">
                          {t.author}
                        </div>

                        {(t.source || t.verified) && (
                          <div className="flex items-center gap-2 text-[1.15rem] text-muted-foreground">
                            {t.source && <span>{t.source}</span>}
                            {t.source && t.verified && <span>•</span>}
                            {t.verified && <span>Verified Review</span>}
                          </div>
                        )}

                        {t.role && (
                          <div className="text-[1.2rem] text-muted-foreground">
                            {t.role}
                          </div>
                        )}

                        {t.href && (
                          <a
                            href={t.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-[1.2rem] font-medium hover:underline"
                          >
                            Read original review
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </Carousel>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function AuthorSection({ author }: { author: AuthorInfo }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[90rem]">
        <div className="border border-border rounded-[var(--radius)] p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-start">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-muted/40 flex-shrink-0">
            {author.image ? (
              <img
                src={author.image}
                alt={author.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full" />
            )}
          </div>
          <div>
            <div className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground mb-1">
              Written by
            </div>
            <div className="text-[1.8rem] font-medium">{author.name}</div>
            {author.role && (
              <div className="text-[1.4rem] text-muted-foreground">
                {author.role}
              </div>
            )}
            {author.bio && (
              <p className="text-[1.5rem] text-muted-foreground leading-relaxed mt-3">
                {author.bio}
              </p>
            )}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function ArticlesSection({ articles }: { articles: ArticleItem[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div>
          <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-10 text-center">
            Related articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a, i) => (
              <Link
                key={i}
                to={a.href}
                className="block border border-border rounded-[var(--radius)] overflow-hidden hover:bg-muted/30 transition-colors"
              >
                {a.image && (
                  <img
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover"
                    style={{ aspectRatio: "16/9" }}
                  />
                )}
                <div className="p-6">
                  {a.date && (
                    <div className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                      {formatDate(a.date)}
                    </div>
                  )}
                  <h3 className="text-[1.8rem] font-medium">{a.title}</h3>
                  {a.excerpt && (
                    <p className="text-[1.4rem] text-muted-foreground mt-2 leading-relaxed">
                      {a.excerpt}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function RelatedPagesSection({ pages }: { pages: InternalLink[] }) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[120rem]">
        <div>
          <h2 className="text-[2rem] md:text-[2.4rem] font-serif mb-6">
            Related topics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pages.map((p) => (
              <Link
                key={p.href}
                to={p.href}
                className="border border-border rounded-[var(--radius)] p-5 hover:bg-muted/40 transition-colors"
              >
                <div className="text-[1.6rem] font-medium">{p.label}</div>
                {p.description && (
                  <div className="text-[1.3rem] text-muted-foreground mt-1">
                    {p.description}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function CTASection({
  cta,
  eyebrow,
}: {
  cta: NonNullable<SEOLandingPageProps["cta"]>;
  eyebrow?: string;
}) {
  return (
    <Section>
      <AppearOnScroll className="w-full max-w-[90rem]">
        <div className="text-center flex flex-col items-center border border-border rounded-[var(--radius)] p-10 md:p-16 bg-muted/20">
          {eyebrow && (
            <div className="text-[1.2rem] uppercase tracking-[0.2em] text-muted-foreground mb-4">
              {eyebrow}
            </div>
          )}
          {cta.heading && (
            <h2 className="text-[2.6rem] md:text-[3.6rem] font-serif leading-tight mb-4">
              {cta.heading}
            </h2>
          )}
          {cta.body && (
            <p className="text-[1.6rem] md:text-[1.8rem] text-muted-foreground max-w-[60rem] mb-8">
              {cta.body}
            </p>
          )}
          <div className="flex flex-wrap gap-4 justify-center">
            {cta.primary && <CTAButton cta={cta.primary} variant="primary" />}
            {cta.secondary && (
              <CTAButton cta={cta.secondary} variant="secondary" />
            )}
          </div>
        </div>
      </AppearOnScroll>
    </Section>
  );
}

function CTAButton({
  cta,
  variant,
  fullWidth,
}: {
  cta: CTA;
  variant: "primary" | "secondary";
  fullWidth?: boolean;
}) {
  const base = fullWidth ? "w-full " : "";
  const cls =
    base +
    (variant === "primary"
      ? "inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background text-[1.5rem] font-medium hover:opacity-90 transition-opacity"
      : "inline-flex items-center justify-center px-8 py-4 rounded-full border border-border text-[1.5rem] font-medium hover:bg-muted/40 transition-colors");

  if (cta.external) {
    return (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        {cta.label}
      </a>
    );
  }
  return (
    <Link to={cta.href} className={cls}>
      {cta.label}
    </Link>
  );
}
