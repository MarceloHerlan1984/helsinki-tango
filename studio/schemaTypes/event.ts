import { defineType, defineField } from "sanity";

export const eventType = defineType({
  name: "event",
  title: "Event",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "content", title: "Content" },
    { name: "people", title: "Teachers & DJs" },
    { name: "media", title: "Media" },
    { name: "meta", title: "Meta & Links" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "main",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "main",
      options: { source: "title", maxLength: 96 },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      group: "main",
      options: {
        list: [
          { title: "Upcoming", value: "upcoming" },
          { title: "Sold out", value: "sold_out" },
          { title: "Finished", value: "finished" },
        ],
        layout: "radio",
      },
      initialValue: "upcoming",
    }),
    defineField({
      name: "level",
      title: "Level",
      type: "string",
      group: "main",
      options: {
        list: [
          { title: "Beginner", value: "beginner" },
          { title: "Intermediate", value: "intermediate" },
          { title: "Advanced", value: "advanced" },
          { title: "All levels", value: "all" },
        ],
        layout: "radio",
      },
      initialValue: "all",
    }),
    defineField({
      name: "eventType",
      title: "Event type",
      type: "string",
      group: "main",
      options: {
        list: [
          { title: "Try Out", value: "try-out" },
          { title: "Course", value: "course" },
          { title: "Workshop", value: "workshop" },
          { title: "Intensive", value: "intensive" },
          { title: "Milonga", value: "milonga" },
        ],
      },
    }),
    defineField({
      name: "categories",
      title: "Categories / Tags",
      type: "array",
      group: "main",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Try-out", value: "Try-out" },
          { title: "Beginner Intensive", value: "Beginner Intensive" },
          { title: "Workshop", value: "Workshop" },
          { title: "Festival", value: "Festival" },
          { title: "Marathon", value: "Marathon" },
        ],
      },
    }),
    defineField({
      name: "startDate",
      type: "datetime",
      group: "main",
      validation: (R) => R.required(),
    }),
    defineField({ name: "endDate", type: "datetime", group: "main" }),

    defineField({
      name: "shortDescription",
      title: "Short description (card intro)",
      type: "text",
      rows: 3,
      group: "content",
    }),
    defineField({
      name: "description",
      title: "Legacy description",
      type: "text",
      rows: 4,
      group: "content",
      description: "Legacy plain-text description. Prefer the rich sections below.",
    }),
    defineField({
      name: "about",
      title: "About the event",
      type: "array",
      of: [{ type: "block" }],
      group: "content",
    }),
    defineField({
      name: "highlights",
      title: "Festival highlights",
      type: "array",
      of: [{ type: "block" }],
      group: "content",
    }),
    defineField({
      name: "schedule",
      title: "Schedule",
      type: "array",
      of: [{ type: "block" }],
      group: "content",
    }),
    defineField({
      name: "workshops",
      title: "Workshops",
      type: "array",
      of: [{ type: "block" }],
      group: "content",
    }),
    defineField({
      name: "milongas",
      title: "Milongas / Parties",
      type: "array",
      of: [{ type: "block" }],
      group: "content",
    }),

    defineField({
      name: "teachers",
      type: "array",
      group: "people",
      of: [{ type: "reference", to: [{ type: "teacher" }] }],
    }),
    defineField({
      name: "djs",
      title: "DJs",
      type: "array",
      group: "people",
      of: [{ type: "reference", to: [{ type: "dj" }] }],
    }),

    defineField({
      name: "coverImage",
      type: "image",
      group: "media",
      options: { hotspot: true },
    }),
    defineField({
      name: "gallery",
      type: "array",
      group: "media",
      of: [{ type: "image", options: { hotspot: true } }],
    }),

    defineField({ name: "venue", type: "string", group: "meta" }),
    defineField({ name: "address", type: "string", group: "meta" }),
    defineField({ name: "mapsUrl", title: "Google Maps URL", type: "url", group: "meta" }),
    defineField({
      name: "location",
      title: "Location (city / short)",
      type: "string",
      group: "meta",
    }),
    defineField({ name: "price", type: "string", group: "meta" }),
    defineField({ name: "registrationUrl", type: "url", group: "meta" }),
    defineField({ name: "facebookUrl", type: "url", group: "meta" }),
    defineField({ name: "websiteUrl", type: "url", group: "meta" }),
  ],
  preview: {
    select: { title: "title", subtitle: "startDate", media: "coverImage" },
  },
});
