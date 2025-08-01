import mongoose from 'mongoose'

export const vendorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String
    },
    description: {
      type: String
    }
    //other needed fields
  },
  { timestamps: true }
)

export const vendorModel = mongoose.model('Vendor', vendorSchema)
