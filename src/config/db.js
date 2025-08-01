import mongoose from 'mongoose'
import { env } from './env.js'

export const startDb = () => {
  const dbUri = env.DB_URI

  mongoose.connect(dbUri)

  return new Promise((resolve, reject) => {
    mongoose.connection
      .on('open', () => {
        console.log('Database connected successfully')
        resolve()
      })
      .on('error', (err) => {
        console.error('Database connection error:', err)
        reject(err)
      })
  })
}

export const stopDb = async () => {
  // Placeholder for database disconnection logic
  try {
    await mongoose.disconnect()
    console.log('Database connection closed')
  } catch (error) {
    console.error('Error stopping the database:', error)
  }
}
