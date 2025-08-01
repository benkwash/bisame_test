import { Router } from 'express'
import { handleAsyncErrors } from '../../utils/handle-async-errors.js'

import { singUpController, singInController } from './users.controller.js'

import {
  validateUserSignUpRequest,
  validateUserSignInRequest
} from './user.validations.js'

export const v1Routes = Router()

export const v1PublicRoutes = Router()
  .post(
    '/signup',
    validateUserSignUpRequest,
    handleAsyncErrors(singUpController)
  )
  .post(
    '/signin',
    validateUserSignInRequest,
    handleAsyncErrors(singInController)
  )

export const userRoutes = Router().use('/v1/users', v1Routes)

export const publicUserRoutes = Router().use('/v1/users', v1PublicRoutes)
