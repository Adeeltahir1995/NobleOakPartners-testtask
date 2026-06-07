import Database from "better-sqlite3"
import { dirname } from "node:path"
import { mkdirSync } from "node:fs"

export type DatabaseConnection = Database.Database

export function createDatabase(filePath: string): DatabaseConnection {
  if (filePath !== ":memory:") {
    mkdirSync(dirname(filePath), { recursive: true })
  }

  const db = new Database(filePath)
  db.pragma("journal_mode = WAL")
  db.pragma("foreign_keys = ON")

  return db
}
