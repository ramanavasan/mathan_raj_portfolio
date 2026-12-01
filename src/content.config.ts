import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content'; 
import { z } from 'astro/zod';

const works = defineCollection({
    loader: glob({pattern: "src/content/**/*.md"}),
    schema: ({image}) => z.object({
        title: z.string().max(80),
        slug: z.string(),
        client: z.string().max(80),
        category: z.string(),
        services: z.string().max(100),
        year: z.string().max(10),
        featuredImage: image(),
        imageTwo: image().optional(),
        imageThree: image().optional(),
        imageFour: image().optional(),
        liveSite: z.string().optional(),
        description: z.string().max(600),
        isFeatured: z.boolean(),
        isDraft: z.boolean()
    })
});

export const collections = { works };
