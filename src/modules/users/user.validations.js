import { celebrate, Joi, Segments } from 'celebrate'
import { ROLES } from '../../constants/roles.js'

export const validateUserSignUpRequest = celebrate({
  [Segments.BODY]: {
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    role: Joi.string()
      .valid(ROLES.ADMIN, ROLES.CUSTOMER, ROLES.VENDOR)
      .default(ROLES.CUSTOMER),
    businessName: Joi.string().when('role', {
      is: ROLES.VENDOR,
      then: Joi.required(),
      otherwise: Joi.forbidden()
    }),
    businessDescription: Joi.string().when('role', {
      is: ROLES.VENDOR,
      then: Joi.required(),
      otherwise: Joi.forbidden()
    })
  }
})

export const validateUserSignInRequest = celebrate({
  [Segments.BODY]: {
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required()
  }
})
