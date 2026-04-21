import http from 'http'
import app from "./app.ts"
import connectToDB from "./config/db.ts"
import { config } from "./config/env.ts"
import { Server } from 'socket.io'
import { setupSocket } from './socket/socket.ts'

const startServer = async () => {
    try {
        await connectToDB()

        const server = http.createServer(app);

        const io = new Server(server, {
            cors: {
                origin: "*",
                methods: ["GET", "POST"]
            }
        })


        setupSocket(io);


        server.listen(config.port, () => {
            console.log(`Server running on http://localhost:${config.port}`)
        })

    } catch (error) {
        console.log("Error:", error)
    }
}



startServer()