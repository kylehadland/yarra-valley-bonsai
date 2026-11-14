import { defineCollection, z } from 'astro:content';

const homepage = defineCollection({
  type: 'content',
  schema: z.object({ title: z.string(), updated: z.coerce.date() })
});
const newsletters = defineCollection({
  type: 'data',
  schema: z.object({ title: z.string(), date: z.coerce.date(), file: z.string(), description: z.string().optional() })
});
const treeProfiles = defineCollection({
  type: 'data',
  schema: z.object({ title: z.string(), file: z.string() })
});
const events = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    eventDate: z.string(),
    summary: z.string(),
    photos: z.array(z.object({ src: z.string(), alt: z.string() }))
  })
});
export const collections = { homepage, newsletters, 'tree-profiles': treeProfiles, events };
