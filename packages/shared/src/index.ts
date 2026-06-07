import { z } from "zod"

const sectionBaseSchema = z.object({
  id: z.string(),
  sortOrder: z.number().int().nonnegative(),
})

export const heroSectionSchema = sectionBaseSchema.extend({
  type: z.literal("hero"),
  payload: z.object({
    headline: z.string().min(1),
    subheading: z.string().min(1),
    eyebrow: z.string().optional(),
  }),
})

export const serviceListSectionSchema = sectionBaseSchema.extend({
  type: z.literal("serviceList"),
  payload: z.object({
    title: z.string().min(1),
    intro: z.string().optional(),
    items: z
      .array(
        z.object({
          title: z.string().min(1),
          description: z.string().min(1),
        })
      )
      .min(1),
  }),
})

export const ctaSectionSchema = sectionBaseSchema.extend({
  type: z.literal("cta"),
  payload: z.object({
    text: z.string().min(1),
    buttonLabel: z.string().min(1),
    targetId: z.string().min(1),
  }),
})

export const leadFormSectionSchema = sectionBaseSchema.extend({
  type: z.literal("leadForm"),
  payload: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    submitLabel: z.string().min(1),
    successMessage: z.string().min(1),
  }),
})

export const landingPageSectionSchema = z.discriminatedUnion("type", [
  heroSectionSchema,
  serviceListSectionSchema,
  ctaSectionSchema,
  leadFormSectionSchema,
])

export const landingPageSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  sections: z.array(landingPageSectionSchema),
})

export const leadSubmissionInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z.string().trim().min(10, "Please add a little more detail."),
  sourceSlug: z.string().trim().min(1),
})

export const leadSubmissionResponseSchema = z.object({
  id: z.string(),
  message: z.string(),
})

export type LandingPageSection = z.infer<typeof landingPageSectionSchema>
export type LandingPage = z.infer<typeof landingPageSchema>
export type HeroSection = z.infer<typeof heroSectionSchema>
export type ServiceListSection = z.infer<typeof serviceListSectionSchema>
export type CtaSection = z.infer<typeof ctaSectionSchema>
export type LeadFormSection = z.infer<typeof leadFormSectionSchema>
export type LeadSubmissionInput = z.infer<typeof leadSubmissionInputSchema>
export type LeadSubmissionResponse = z.infer<
  typeof leadSubmissionResponseSchema
>
