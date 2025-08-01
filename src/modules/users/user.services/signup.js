import mongoose from 'mongoose'
import { insert } from '../user.model/index.js'
import { hashPassword } from '../../../utils/password.js'
import { generateToken } from '../../../utils/jwt.js'
import { ROLES } from '../../../constants/roles.js'
import { createVendor } from '../../vendors/vendor.services/create-vendor.js'

export const signUpUser = async ({
  password,
  role,
  businessName,
  businessDescription,
  ...rest
}) => {
  const hashedPassword = await hashPassword(password)
  const session = await mongoose.startSession()

  console.log('here')
  try {
    let token

    await session.withTransaction(async () => {
      let vendorId = null
      if (role === ROLES.VENDOR) {
        const vendor = await createVendor({
          name: businessName,
          description: businessDescription
        })

        vendorId = vendor._id
      }

      const user = await insert({
        ...rest,
        role,
        vendorId,
        password: hashedPassword
      })

      const { name, role: userRole, permissions, _id } = user

      token = generateToken({
        userId: _id,
        name,
        role: userRole,
        permissions
      })
    })

    return token
  } catch (error) {
    await session.abortTransaction()
    throw error
  } finally {
    session.endSession()
  }
}
