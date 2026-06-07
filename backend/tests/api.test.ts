import request from "supertest"
import { describe, expect, it } from "vitest"
import { initializeDatabase } from "../src/db/index.js"
import { createApp } from "../src/http/app.js"
import { LeadRepository } from "../src/modules/leads/lead-repository.js"

function createTestContext() {
  const db = initializeDatabase(":memory:")
  const app = createApp(db)
  const leads = new LeadRepository(db)

  return { app, db, leads }
}

describe("NobleOak API", () => {
  it("returns health status", async () => {
    const { app, db } = createTestContext()

    await request(app).get("/api/health").expect(200, { status: "ok" })

    db.close()
  })

  it("returns seeded landing page sections in order", async () => {
    const { app, db } = createTestContext()

    const response = await request(app).get("/api/pages/campaign").expect(200)

    expect(response.body.slug).toBe("campaign")
    expect(response.body.title).toBe("NobleOak Partners Campaign")
    expect(
      response.body.sections.map(
        (section: { type: string; sortOrder: number }) => [
          section.type,
          section.sortOrder,
        ]
      )
    ).toEqual([
      ["hero", 0],
      ["serviceList", 1],
      ["cta", 2],
      ["leadForm", 3],
    ])
    expect(
      response.body.sections.find(
        (section: { type: string }) => section.type === "serviceList"
      ).payload.items
    ).toHaveLength(3)

    db.close()
  })

  it("returns 404 for missing landing pages", async () => {
    const { app, db } = createTestContext()

    const response = await request(app).get("/api/pages/missing").expect(404)

    expect(response.body.error.message).toBe("Landing page not found.")

    db.close()
  })

  it("rejects invalid lead submissions with field-level details", async () => {
    const { app, leads, db } = createTestContext()

    const response = await request(app)
      .post("/api/leads")
      .send({
        name: "",
        email: "not-an-email",
        message: "short",
        sourceSlug: "campaign",
      })
      .expect(400)

    expect(response.body.error.message).toBe("Validation failed.")
    expect(
      response.body.error.details.map((detail: { path: string }) => detail.path)
    ).toEqual(["name", "email", "message"])

    expect(leads.count()).toBe(0)
    db.close()
  })

  it("stores valid lead submissions", async () => {
    const { app, leads, db } = createTestContext()

    const response = await request(app)
      .post("/api/leads")
      .send({
        name: "Avery Stone",
        email: "avery@example.com",
        message: "I would like to discuss succession planning options.",
        sourceSlug: "campaign",
      })
      .expect(201)

    expect(response.body.id).toEqual(expect.any(String))
    expect(response.body.message).toBe("Lead submitted successfully.")
    expect(leads.count()).toBe(1)

    const storedLead = db
      .prepare(
        "select name, email, message, source_slug from leads where id = ?"
      )
      .get(response.body.id) as {
      name: string
      email: string
      message: string
      source_slug: string
    }

    expect(storedLead).toEqual({
      name: "Avery Stone",
      email: "avery@example.com",
      message: "I would like to discuss succession planning options.",
      source_slug: "campaign",
    })

    db.close()
  })
})
