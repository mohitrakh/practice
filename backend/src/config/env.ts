import dotenv from 'dotenv'

dotenv.config()

const _config = {
    port: process.env.PORT || 4000,
    mongoUri: process.env.MONGO_URI,
    jwtSecret: process.env.JWT_SECRET || "asdf"
}

export const config = Object.freeze(_config)