import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    category: z.string(),
    readingTime: z.number(),
    featured: z.boolean().optional().default(false),
    hidden: z.boolean().optional().default(false),
    locale: z.string().default("en"),
    urlSlug: z.string().optional(),
    translationKey: z.string().optional(),
    coverImage: image().optional(),
    updatedDate: z.date().optional(),
    embedTool: z.enum(["quit", "burn"]).optional(),
  }),
});

export const collections = { blog };
