import type { DatabaseConnection } from "./client.js"

const landingPage = {
  id: "page_campaign",
  slug: "campaign",
  title: "NobleOak Partners Campaign",
}

const sections = [
  {
    id: "hero_primary",
    type: "hero",
    sortOrder: 0,
    payload: {
      eyebrow: "Private wealth advisory",
      headline: "Financial clarity for families with complex lives.",
      subheading:
        "NobleOak Partners helps high-net-worth individuals and family offices coordinate wealth strategy, tax planning, and succession decisions with quiet precision.",
    },
  },
  {
    id: "services_overview",
    type: "serviceList",
    sortOrder: 1,
    payload: {
      title: "Advisory built around the decisions that matter most",
      intro:
        "Each engagement is shaped around a family's liquidity, legacy, and governance needs.",
      items: [
        {
          title: "Wealth management",
          description:
            "Portfolio strategy, reporting, and decision support for concentrated and multi-asset wealth.",
        },
        {
          title: "Tax planning",
          description:
            "Forward-looking coordination across advisors to reduce friction before major transactions.",
        },
        {
          title: "Succession advisory",
          description:
            "Governance and transfer planning for families preparing assets, roles, and responsibilities for the next generation.",
        },
      ],
    },
  },
  {
    id: "cta_consultation",
    type: "cta",
    sortOrder: 2,
    payload: {
      text: "Start with a confidential conversation about your goals, constraints, and current advisory structure.",
      buttonLabel: "Request a consultation",
      targetId: "lead-form",
    },
  },
  {
    id: "lead_capture",
    type: "leadForm",
    sortOrder: 3,
    payload: {
      title: "Tell us what you are planning",
      intro:
        "Share a few details and a NobleOak advisor will follow up with a focused next step.",
      submitLabel: "Send inquiry",
      successMessage:
        "Thank you. Your inquiry has been received and our team will be in touch.",
    },
  },
]

export function seedDefaultContent(db: DatabaseConnection) {
  const existingPage = db
    .prepare("select id from pages where slug = ?")
    .get(landingPage.slug)

  if (existingPage) {
    return
  }

  const insertPage = db.prepare(
    "insert into pages (id, slug, title) values (?, ?, ?)"
  )
  const insertSection = db.prepare(`
    insert into sections (id, page_id, type, sort_order, payload_json)
    values (?, ?, ?, ?, ?)
  `)

  const seed = db.transaction(() => {
    insertPage.run(landingPage.id, landingPage.slug, landingPage.title)

    for (const section of sections) {
      insertSection.run(
        section.id,
        landingPage.id,
        section.type,
        section.sortOrder,
        JSON.stringify(section.payload)
      )
    }
  })

  seed()
}
