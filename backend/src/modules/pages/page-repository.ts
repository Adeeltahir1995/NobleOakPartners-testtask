import {
  landingPageSchema,
  type LandingPage,
  type LandingPageSection,
} from "@nobleoak/shared"
import type { DatabaseConnection } from "../../db/client.js"

type PageRow = {
  id: string
  slug: string
  title: string
}

type SectionRow = {
  id: string
  type: LandingPageSection["type"]
  sort_order: number
  payload_json: string
}

export class PageRepository {
  constructor(private readonly db: DatabaseConnection) {}

  findBySlug(slug: string): LandingPage | null {
    const page = this.db
      .prepare("select id, slug, title from pages where slug = ?")
      .get(slug) as PageRow | undefined

    if (!page) {
      return null
    }

    const sectionRows = this.db
      .prepare(
        `
          select id, type, sort_order, payload_json
          from sections
          where page_id = ?
          order by sort_order asc
        `
      )
      .all(page.id) as SectionRow[]

    const sections = sectionRows.map((section) => ({
      id: section.id,
      type: section.type,
      sortOrder: section.sort_order,
      payload: JSON.parse(section.payload_json),
    }))

    return landingPageSchema.parse({
      slug: page.slug,
      title: page.title,
      sections,
    })
  }
}
