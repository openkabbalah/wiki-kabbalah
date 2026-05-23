import { defineCollection, z } from 'astro:content'

const nombres = defineCollection({
  type: 'content',
  schema: z.object({
    numero: z.number(),
    nombre: z.string(),
    hebreo: z.string(),
    fechaInicio: z.string(),
    fechaFin: z.string(),
    significado: z.string(),
    meditacion: z.string(),
    gematria: z.number().optional(),
    letras: z.string().optional(),
    tags: z.string().optional(),
    linkYoutube: z.string().optional(),
    description: z.string(),
  })
})

export const collections = { nombres }
