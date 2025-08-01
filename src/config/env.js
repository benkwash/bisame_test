const { PORT, DB_URI, JWT_SECRET } = process.env

if (!PORT || !DB_URI || !JWT_SECRET) {
  throw new Error('Missing environment variables')
}

export const env = {
  PORT,
  DB_URI,
  JWT_SECRET
}
