import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  blog: defineCollection({
    loader: glob({ base: "./src/content/blog", pattern: "*.md" }),
    schema: z.object({
      title: z.string().min(10).max(110),
      description: z.string().min(35).max(165),
      category: z.enum(["Débroussaillage", "Haies", "Entretien"]),
      published: z.coerce.date(),
      draft: z.boolean().default(true),
    }),
  }),
};
