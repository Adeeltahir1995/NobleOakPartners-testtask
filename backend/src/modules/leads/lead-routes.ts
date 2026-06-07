import { Router } from "express"
import type { DatabaseConnection } from "../../db/client.js"
import { LeadRepository } from "./lead-repository.js"
import { LeadService } from "./lead-service.js"

export function createLeadRouter(db: DatabaseConnection) {
  const router = Router()
  const service = new LeadService(new LeadRepository(db))

  router.post("/", (req, res) => {
    res.status(201).json(service.submit(req.body))
  })

  return router
}
