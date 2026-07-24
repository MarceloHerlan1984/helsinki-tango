import { defineType, defineField } from "sanity";

export const teacherType = defineType({
  name: "teacher",
  title: "Teacher",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (R) => R.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
    }),
    defineField({
      name: "photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "bio",
      title: "Biography",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({ name: "website", type: "url" }),
  ],
  preview: {
    select: { title: "name", media: "photo" },
  },
});
