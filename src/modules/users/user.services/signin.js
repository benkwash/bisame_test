import { getByEmail } from '../user.model/index.js'
import { comparePasswords } from '../../../utils/password.js'
import { generateToken } from '../../../utils/jwt.js'
import { invalidCredentialsError } from '../../../utils/errors.js'

export const signInUser = async ({ email, password }) => {
  const user = await getByEmail(email)

  if (!user) {
    throw invalidCredentialsError
  }

  const isValidPassword = await comparePasswords({
    password,
    hashedPassword: user.password
  })

  if (!isValidPassword) {
    throw invalidCredentialsError
  }

  const token = generateToken({
    userId: user._id,
    name: user.name,
    role: user.role,
    permissions: user.permissions,
    vendorId: user.vendorId
  })

  return token
}
