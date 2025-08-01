import { Router } from 'express'
import { handleAsyncErrors } from '../../utils/handle-async-errors.js'

import {
  updateVendor,
  addVendorStaff,
  removeVendorStaff
} from './vendor.controller.js'

export const v1Routes = Router().post(
  '/:id/staff',
  handleAsyncErrors(addVendorStaff)
)

export const v1PublicRoutes = Router()

export const vendorRoutes = Router().use('/v1/vendors', v1Routes)

export const publicVendorRoutes = Router().use('/v1/vendors', v1PublicRoutes)
