import express from 'express'
import { errors } from 'celebrate'
import pino from 'pino-http'
import { logger } from './utils/logger.js'
import { routes, publicRoutes } from './routes.js'
import { errorsMiddleware } from './middlewares/errors.middleware.js'
import { authMiddleware } from './middlewares/auth.middleware.js'

const log = logger({ serviceName: 'app' })

const loggerMiddleware = pino({
  logger: log
})

export const app = () =>
  express()
    .use(loggerMiddleware)
    .use(express.json())
    .get('/health', (req, res) => {
      res.send('Alive')
    })
    .use(publicRoutes)
    .use(authMiddleware)
    .use(routes)
    .use(errorsMiddleware)
    .use(errors())
