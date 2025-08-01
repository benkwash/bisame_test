import { celebrate, Joi, Segments } from 'celebrate'

export const validateVendorUpdateRequest = celebrate({
  [Segments.BODY]: {
    name: Joi.string(),
    email: Joi.string().email(),
    description: Joi.string()
  }
})

export const validateAddVendorStaffRequest = celebrate({
  [Segments.PARAMS]: {
    id: Joi.string().required()
  },
  [Segments.BODY]: {
    email: Joi.string().email().required(),
    permissions: Joi.array().items(Joi.string()).required(),
    password: Joi.string().min(8).required()
  }
})
