import { userModel, refreshTokenModel } from './users.schema.js'

export const insert = async (userData) => {
  const user = new userModel(userData)
  return await user.save()
}

export const remove = async (userId) => {
  return await userModel.findByIdAndDelete(userId)
}

export const update = async (userId, updateData) => {
  return await userModel.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true
  })
}

export const get = async (userId) => {
  return await userModel.findById(userId)
}

export const getByEmail = async (email) => {
  return await userModel.findOne({ email })
}
