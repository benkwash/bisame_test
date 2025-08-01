import {
  notFoundError,
  badRequestError,
  unAuthorizedError
} from './http-exceptions.js'

export const errors = {
  USER_NOT_FOUND: 'User not found',
  INVALID_CREDENTIALS: 'Invalid credentials'
}

export const userNotFoundError = notFoundError({
  code: 'USER_NOT_FOUND',
  message: errors.USER_NOT_FOUND
})

export const invalidCredentialsError = unAuthorizedError({
  code: 'INVALID_CREDENTIALS',
  message: errors.INVALID_CREDENTIALS
})
