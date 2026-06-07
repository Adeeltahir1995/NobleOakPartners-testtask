import {
  leadSubmissionInputSchema,
  type LeadSubmissionInput,
  type LeadSubmissionResponse,
} from "@nobleoak/shared"
import { randomUUID } from "node:crypto"
import type { LeadRepository } from "./lead-repository.js"

export class LeadService {
  constructor(private readonly leads: LeadRepository) {}

  submit(input: unknown): LeadSubmissionResponse {
    const lead = leadSubmissionInputSchema.parse(input)
    const storedLead = this.leads.create({
      ...lead,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
    })

    return {
      id: storedLead.id,
      message: "Lead submitted successfully.",
    }
  }

  countLeads() {
    return this.leads.count()
  }
}

export type { LeadSubmissionInput }
