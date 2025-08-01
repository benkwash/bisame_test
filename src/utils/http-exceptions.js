import { HTTP_STATUS } from './http-response-codes.js'

export class HttpException extends Error {
  constructor(status, message, code = '') {
    super(message)
    this.status = status
    this.message = message
    this.code = code
  }
}

export const unProcessableEntityError = ({
  status = HTTP_STATUS.UNPROCESSABLE_ENTITY,
  message = '',
  code = ''
}) => new HttpException(status, message, code)

export const badRequestError = ({
  status = HTTP_STATUS.BAD_REQUEST,
  message = '',
  code = ''
}) => new HttpException(status, message, code)

export const unAuthorizedError = ({
  status = HTTP_STATUS.UNAUTHORIZED,
  message = '',
  code = ''
}) => new HttpException(status, message, code)

export const notFoundError = ({
  status = HTTP_STATUS.NOT_FOUND,
  message = '',
  code = ''
}) => new HttpException(status, message, code)
