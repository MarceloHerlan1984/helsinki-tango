import type { SEOLandingPageProps } from "@/components/seo/SEOLandingPage";

/**
 * Per-landing-page content module.
 *
 * Everything visual/long-form lives here (sections, faq, benefits,
 * stats, testimonials, teachers, cta, gallery, article metadata, etc.).
 *
 * config.ts only holds routing + head metadata (slug, title, seoTitle,
 * metaDescription, subtitle) and imports one of these per page.
 */
export type SEOLandingContent = Partial<
  Pick<
    SEOLandingPageProps,
    | "heroImage"
    | "sections"
    | "faq"
    | "benefits"
    | "stats"
    | "achievements"
    | "testimonials"
    | "teachers"
    | "classes"
    | "showUpcomingEvents"
    | "upcomingEventsLimit"
    | "gallery"
    | "youtubeId"
    | "videoTitle"
    | "articles"
    | "relatedPages"
    | "cta"
    | "course"
    | "lastUpdated"
    | "readingTimeMinutes"
    | "author"
    | "extraJsonLd"
    | "countries"
  >
>;
