import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const activities = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/activities"
  }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum([
      "Presentation",
      "Poster",
      "Conference",
      "Research",
      "Outreach",
      "Event",
      "Other"
    ]),
    location: z.string().optional(),
    link: z.string().url().optional(),
  }),
});

const publications = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/publications"
  }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    year: z.number().int(),
    month: z.number().int().min(1).max(12),
    journal: z.string(),
    volume: z.string().optional(),
    number: z.string().optional(),
    pages: z.string().optional(),
    doi: z.string().optional(),
    arxiv: z.string().optional(),
  }),
});

export const collections = { activities, publications };
