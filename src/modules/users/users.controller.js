import { HTTP_STATUS } from '../../utils/http-response-codes.js'
import { signUpUser, signInUser } from './user.services/index.js'

export const singUpController = async (req, res, next) => {
  const token = await signUpUser(req.body)
  res.status(HTTP_STATUS.CREATED).json({ token })
}

export const singInController = async (req, res, next) => {
  const token = await signInUser(req.body)

  res.status(HTTP_STATUS.OK).json({ token })
}
