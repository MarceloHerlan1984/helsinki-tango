import { defineType, defineField } from "sanity";

export const milongaType = defineType({
  name: "milonga",
  title: "Milonga",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "content", title: "Content" },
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
      name: "date",
      type: "date",
      group: "main",
      validation: (R) => R.required(),
    }),
    defineField({ name: "startTime", title: "Start time", type: "string", group: "main", description: "e.g. 20:00" }),
    defineField({ name: "endTime", title: "End time", type: "string", group: "main", description: "e.g. 01:00" }),
    defineField({
      name: "published",
      type: "boolean",
      group: "main",
      initialValue: true,
    }),
    defineField({
      name: "featured",
      type: "boolean",
      group: "main",
      initialValue: false,
    }),

    defineField({ name: "venueName", title: "Venue name", type: "string", group: "meta" }),
    defineField({ name: "streetAddress", title: "Street address", type: "string", group: "meta" }),
    defineField({ name: "city", type: "string", group: "meta" }),
    defineField({ name: "djName", title: "DJ name", type: "string", group: "meta" }),
    defineField({ name: "showCouple", title: "Show couple", type: "string", group: "meta" }),
    defineField({ name: "facebookUrl", title: "Facebook event URL", type: "url", group: "meta" }),
    defineField({ name: "registrationUrl", title: "Ticket / registration URL", type: "url", group: "meta" }),

    defineField({
      name: "shortDescription",
      title: "Short description",
      type: "text",
      rows: 3,
      group: "content",
    }),
    defineField({
      name: "description",
      title: "Full description",
      type: "array",
      of: [{ type: "block" }],
      group: "content",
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
  ],
  preview: {
    select: { title: "title", subtitle: "date", media: "coverImage" },
  },
});
