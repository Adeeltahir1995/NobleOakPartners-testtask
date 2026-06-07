import type { LeadSubmissionInput } from "@nobleoak/shared"
import type { DatabaseConnection } from "../../db/client.js"

export type StoredLead = LeadSubmissionInput & {
  id: string
  createdAt: string
}

export class LeadRepository {
  constructor(private readonly db: DatabaseConnection) {}

  create(lead: StoredLead) {
    this.db
      .prepare(
        `
          insert into leads (id, name, email, message, source_slug, created_at)
          values (?, ?, ?, ?, ?, ?)
        `
      )
      .run(
        lead.id,
        lead.name,
        lead.email,
        lead.message,
        lead.sourceSlug,
        lead.createdAt
      )

    return lead
  }

  count() {
    const result = this.db
      .prepare("select count(*) as count from leads")
      .get() as { count: number }

    return result.count
  }
}
