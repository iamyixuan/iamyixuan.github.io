import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const research = defineCollection({
  loader: glob({ base: "./src/content/research", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(40),
    order: z.number().int().nonnegative()
  })
});

const work = defineCollection({
  loader: glob({ base: "./src/content/work", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(40),
    status: z.string().min(1),
    order: z.number().int().nonnegative(),
    codeUrl: z.string().url().optional(),
    paperUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional()
  })
});

const cv = defineCollection({
  loader: glob({ base: "./src/content/cv", pattern: "**/*.md" }),
  schema: z.object({
    section: z.enum(["education", "experience", "projects", "skills", "presentations", "teaching"]),
    title: z.string().min(1),
    organization: z.string().min(1),
    start: z.string().min(1),
    end: z.string().min(1).optional(),
    order: z.number().int().nonnegative()
  })
});

export const collections = { research, work, cv };
