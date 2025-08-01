import { logger } from '../utils/logger.js'
import { isCelebrateError } from 'celebrate'
import { errors } from '../utils/errors.js'

const log = logger({
  loggerService: 'error'
})

export const errorsMiddleware = (error, req, res, next) => {
  try {
    if (isCelebrateError(error)) {
      return next(error)
    }

    const status = error.status || 500
    const code = error.code

    let message = error.message || code ? errors[code] : 'Something went wrong'

    log.error(
      `[${req.method}] ${req.path} >> StatusCode:: ${status}, Message:: ${message}, Stack:: ${error.stack}`
    )

    res.status(status).json({ error: { message } })
  } catch (error) {
    next(error)
  }
}
