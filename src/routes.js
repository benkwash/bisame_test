import { Router } from 'express'
import { userRoutes, publicUserRoutes } from './modules/users/users.routes.js'

export const routes = Router().use(userRoutes)

export const publicRoutes = Router().use(publicUserRoutes)
