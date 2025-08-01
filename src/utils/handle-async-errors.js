import { logger } from './logger.js'

const log = logger({ serviceName: 'asyncErrors' })

export const handleAsyncErrors =
  // eslint-disable-next-line @typescript-eslint/ban-types
  (fn) => async (req, res, next) => {
    try {
      await fn(req, res, next)
    } catch (error) {
      log.error(error)
      next(error)
    }
  }
