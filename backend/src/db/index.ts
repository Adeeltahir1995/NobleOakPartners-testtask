import { env } from "../config/env.js"
import { createDatabase, type DatabaseConnection } from "./client.js"
import { runMigrations } from "./migrations.js"
import { seedDefaultContent } from "./seed.js"

export function initializeDatabase(filePath = env.DB_FILE): DatabaseConnection {
  const db = createDatabase(filePath)
  runMigrations(db)
  seedDefaultContent(db)

  return db
}
