import { vendorModel } from './vendor.schema.js'

export const insert = async (vendorData) => {
  const vendor = new vendorModel(vendorData)
  return await vendor.save()
}

export const update = async (vendorId, updateData) => {
  return await vendorModel.findByIdAndUpdate(vendorId, updateData, {
    new: true,
    runValidators: true
  })
}

export const remove = async (vendorId) => {
  return await vendorModel.findByIdAndDelete(vendorId)
}

export const get = async (vendorId) => {
  return await vendorModel.findById(vendorId)
}
