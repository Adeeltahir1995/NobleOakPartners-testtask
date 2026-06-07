import { Router } from "express"
import type { DatabaseConnection } from "../../db/client.js"
import { PageRepository } from "./page-repository.js"
import { PageService } from "./page-service.js"

export function createPageRouter(db: DatabaseConnection) {
  const router = Router()
  const service = new PageService(new PageRepository(db))

  router.get("/:slug", (req, res) => {
    res.json(service.getLandingPage(req.params.slug))
  })

  return router
}
