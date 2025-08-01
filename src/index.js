import 'dotenv/config'
import { env } from './config/env.js'
import { app } from './app.js'
import { startDb, stopDb } from './config/db.js'
import { logger } from './utils/logger.js'

const log = logger({ serviceName: 'server' })

async function init() {
  try {
    // Start the database connection
    await startDb()
    await app().listen(env.PORT, () => {
      log.info(`Server is running on port : ${env.PORT}`)
    })
  } catch (error) {
    // Handle any errors that occur during initialization
    log.error('Error starting the server:', error)
    await stopDb()
    process.exit(1)
  }
}

init()
