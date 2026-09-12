import { createClient, type SanityClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.VITE_SANITY_DATASET as string) || "production";
const apiVersion =
  (import.meta.env.VITE_SANITY_API_VERSION as string) || "2024-01-01";

export const sanityEnabled = Boolean(projectId);

export const sanityClient: SanityClient | null = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: "published",
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

type SanityImageSource = Parameters<
  ReturnType<typeof imageUrlBuilder>["image"]
>[0];

export function urlFor(source: SanityImageSource) {
  if (!builder) throw new Error("Sanity client not configured");
  return builder.image(source);
}

// Portable Text block (loose typing to avoid pulling extra deps)
export type PortableTextBlocks = unknown[];

export type SanityPerson = {
  _id: string;
  name: string;
  slug?: { current: string };
  bio?: PortableTextBlocks;
  photo?: SanityImageSource;
  website?: string;
};

export type SanityEvent = {
  _id: string;
  title: string;
  slug?: { current: string };
  shortDescription?: string;
  description?: string;
  about?: PortableTextBlocks;
  highlights?: PortableTextBlocks;
  schedule?: PortableTextBlocks;
  workshops?: PortableTextBlocks;
  milongas?: PortableTextBlocks;
  teachers?: SanityPerson[];
  djs?: SanityPerson[];
  coverImage?: SanityImageSource;
  gallery?: SanityImageSource[];
  startDate: string;
  endDate?: string;
  venue?: string;
  address?: string;
  mapsUrl?: string;
  location?: string;
  price?: string;
  registrationUrl?: string;
  facebookUrl?: string;
  websiteUrl?: string;
  status?: "upcoming" | "sold_out" | "finished" | "past";
  categories?: string[];
  level?: EventLevel;
  eventType?: EventType;
};

export type EventLevel = "beginner" | "intermediate" | "advanced" | "all";

export type EventType =
  | "try-out"
  | "course"
  | "workshop"
  | "intensive"
  | "milonga";

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  "try-out": "Try Out",
  course: "Course",
  workshop: "Workshop",
  intensive: "Intensive",
  milonga: "Milonga",
};

export const EVENT_LEVEL_LABELS: Record<EventLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  all: "All levels",
};

const eventProjection = `
  _id, title, slug, shortDescription, description,
  about, highlights, schedule, workshops, milongas,
  teachers[]->{ _id, name, slug, bio, photo, website },
  djs[]->{ _id, name, slug, bio, photo, website },
  coverImage, gallery,
  startDate, endDate,
  venue, address, mapsUrl, location,
  price, registrationUrl, facebookUrl, websiteUrl,
  status, categories, level, eventType
`;

/**
 * Listing queries filter out events that have already ended.
 * The source of truth is the date, not the manual `status` field:
 * `coalesce(endDate, startDate) >= now()` keeps an event visible until it
 * finishes (falling back to startDate for single-date events with no endDate).
 */
export const eventsQuery = `*[_type == "event" && coalesce(endDate, startDate) >= now()] | order(startDate asc) { ${eventProjection} }`;

export const eventByIdQuery = `*[_type == "event" && _id == $id][0]{ ${eventProjection} }`;

/** Resolve an event by slug first, falling back to document id (legacy links). */
export const eventBySlugOrIdQuery = `*[_type == "event" && (slug.current == $key || _id == $key)][0]{ ${eventProjection} }`;

export const eventsByCategoryQuery = `*[_type == "event" && $category in categories && coalesce(endDate, startDate) >= now()] | order(startDate asc) { ${eventProjection} }`;

/** Upcoming events filtered by level (defaults to "beginner" via $level param).
 *  Date-driven: drops the manual `status` requirement and keeps an event
 *  visible until it actually ends (coalesce(endDate, startDate) >= now()). */
export const eventsByLevelQuery = `*[
  _type == "event" &&
  level == $level &&
  coalesce(endDate, startDate) >= now()
] | order(startDate asc) { ${eventProjection} }`;

export const beginnerEventsQuery = eventsByLevelQuery;

export type SanityMilonga = {
  _id: string;
  title: string;
  slug?: { current: string };
  date: string;
  startTime?: string;
  endTime?: string;
  published?: boolean;
  featured?: boolean;
  venueName?: string;
  streetAddress?: string;
  city?: string;
  djName?: string;
  showCouple?: string;
  facebookUrl?: string;
  registrationUrl?: string;
  shortDescription?: string;
  description?: PortableTextBlocks;
  coverImage?: SanityImageSource;
  gallery?: SanityImageSource[];
};

const milongaProjection = `
  _id, title, slug, date, startTime, endTime, published, featured,
  venueName, streetAddress, city, djName, showCouple,
  facebookUrl, registrationUrl,
  shortDescription, description,
  coverImage, gallery
`;

/**
 * Milongas: `date` is a date-only string ("YYYY-MM-DD") and `endTime` is a
 * free-text time, so we compare at day granularity. A naive `date >= now()`
 * is lexicographic and hides a milonga ON its own date (the date string is a
 * prefix of now()'s datetime string). Appending "T23:59:59Z" makes it a full
 * datetime string, so the comparison keeps today's milonga visible until the
 * end of its date and drops past ones.
 */
export const milongasQuery = `*[_type == "milonga" && published == true && (date + "T23:59:59Z") >= now()] | order(date asc) { ${milongaProjection} }`;

export const milongaBySlugQuery = `*[_type == "milonga" && slug.current == $slug][0]{ ${milongaProjection} }`;
