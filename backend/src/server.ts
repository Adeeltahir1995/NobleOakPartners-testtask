import { env } from "./config/env.js"
import { initializeDatabase } from "./db/index.js"
import { createApp } from "./http/app.js"

const db = initializeDatabase()
const app = createApp(db)

app.listen(env.PORT, () => {
  console.log(`NobleOak API listening on http://localhost:${env.PORT}`)
})
