import { defineContentConfig, defineCollection, z } from '@nuxt/content'
import { asSeoCollection } from '@nuxtjs/seo/content'

const Image = z.object({
  src: z.string(),
  alt: z.string(),
  width: z.number().optional(),
  height: z.number().optional()
})

const Author = z.object({
  name: z.string(),
  description: z.string().optional(),
  username: z.string().optional(),
  twitter: z.string().optional(),
  bluesky: z.string().optional(),
  to: z.string().optional(),
  avatar: Image.optional()
})

export default defineContentConfig({
  collections: {
    pages: defineCollection(
      asSeoCollection({
        type: 'page',
        source: '**/*.md',
      })
    ),
    blog: defineCollection(
      asSeoCollection({
        type: 'page',
        source: 'blog/*',
        schema: z.object({
          image: z.string().editor({ input: 'media' }),
          authors: z.array(Author),
          date: z.string().date(),
          draft: z.boolean().default(false),
          category: z.enum([
            'Workout Tutorials',
            'Nutrition',
            'Fitness Articles',
            'Mindset & Motivation',
            'Training Programs',
            'Success Stories',
            'Fitness Science',
            'Lifestyle & Recovery'
          ]),
          tags: z.array(z.string()),
          featured: z.boolean().default(false)
        })
      })
    ),
  }
})
