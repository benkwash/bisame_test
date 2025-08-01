import mongoose from 'mongoose'
import {
  ROLES_LIST,
  PERMISSIONS_LIST,
  ROLES
} from '../../../constants/roles.js'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vendor',
      default: null,
      required: function () {
        return this.role === ROLES.VENDOR || this.role === ROLES.VENDOR_STAFF
      }
    },
    role: {
      type: String,
      enum: ROLES_LIST
    },
    permissions: {
      type: [String],
      default: [],
      enum: PERMISSIONS_LIST
    }
  },
  { timestamps: true }
)

const refreshTokenSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    token: {
      type: String,
      required: true
    },
    isRevoked: {
      type: Boolean,
      default: false
    },
    expiresAt: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
)

export const userModel = mongoose.model('User', userSchema)
export const refreshTokenModel = mongoose.model(
  'RefreshToken',
  refreshTokenSchema
)
