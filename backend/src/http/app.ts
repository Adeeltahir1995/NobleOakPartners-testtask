import cors from "cors"
import express from "express"
import type { DatabaseConnection } from "../db/client.js"
import { env } from "../config/env.js"
import { errorHandler } from "./error-handler.js"
import { createLeadRouter } from "../modules/leads/lead-routes.js"
import { createPageRouter } from "../modules/pages/page-routes.js"

export function createApp(db: DatabaseConnection) {
  const app = express()

  app.use(cors({ origin: env.CORS_ORIGIN }))
  app.use(express.json())

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" })
  })

  app.use("/api/pages", createPageRouter(db))
  app.use("/api/leads", createLeadRouter(db))
  app.use(errorHandler)

  return app
}
