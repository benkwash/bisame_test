export const ROLES = Object.freeze({
  CUSTOMER: 'customer',
  VENDOR: 'vendor',
  ADMIN: 'admin',
  VENDOR_STAFF: 'vendor_staff'
})

export const ROLES_LIST = Object.freeze(Object.values(ROLES))

export const PERMISSIONS = Object.freeze({
  // Product permissions
  PRODUCT_CREATE: 'product:create',
  PRODUCT_READ: 'product:read',
  PRODUCT_UPDATE: 'product:update',
  PRODUCT_DELETE: 'product:delete',

  // Order permissions
  ORDER_CREATE: 'order:create',
  ORDER_READ: 'order:read',
  ORDER_UPDATE: 'order:update',

  // Admin permissions
  USER_MANAGE: 'user:manage',
  VENDOR_MANAGE: 'vendor:manage'
})
export const PERMISSIONS_LIST = Object.freeze(Object.values(PERMISSIONS))

export const ROLE_PERMISSIONS = Object.freeze({
  [ROLES.CUSTOMER]: [
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.ORDER_CREATE,
    PERMISSIONS.ORDER_READ
  ],
  [ROLES.VENDOR]: [
    PERMISSIONS.VENDOR_MANAGE,
    PERMISSIONS.PRODUCT_CREATE,
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.PRODUCT_UPDATE,
    PERMISSIONS.PRODUCT_DELETE,
    PERMISSIONS.ORDER_READ,
    PERMISSIONS.ORDER_UPDATE
  ],
  [ROLES.VENDOR_STAFF]: [
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.PRODUCT_UPDATE,
    PERMISSIONS.ORDER_READ,
    PERMISSIONS.ORDER_UPDATE
  ],
  [ROLES.ADMIN]: Object.values(PERMISSIONS)
})
