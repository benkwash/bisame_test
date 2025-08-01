import pino from 'pino'

export const logger = ({ serviceName, enabled = true }) => {
  const options = {
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: [
      'token',
      'access_token',
      'password',
      'secret',
      'req.body.password',
      'req.body.token',
      'req.body.secret',
      'req.headers.authorization',
      'req.headers.Authorization'
    ],
    name: serviceName,
    enabled
  }

  return pino(options)
}
