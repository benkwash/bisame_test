import { insert, remove } from '../user.model/index.js'
import { hashPassword } from '../../../utils/password.js'

export const addVendorStaff = async ({ password, ...rest }) => {
  const hashedPassword = await hashPassword(password)

  return await insert({ ...rest, password: hashedPassword })
}

export const removeVendorStaff = async (userId) => {
  return await remove(userId)
}
