import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

const { JWT_SECRET } = env
const TOKEN_EXPIRATION = '1h'

export const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION })
}

export const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET)
}
