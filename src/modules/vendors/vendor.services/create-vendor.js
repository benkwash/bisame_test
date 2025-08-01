import { insert } from '../vendor.model/index.js'
import { hashPassword } from '../../../utils/password.js'

export const createVendor = async ({ password, ...rest }) => {
  const hashedPassword = await hashPassword(password)
  return await insert(vendorData)
}
