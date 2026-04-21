import { io, type Socket } from "socket.io-client";


let socket: Socket = null;
const SOCKET_URL = "http://localhost:4001";

const getSocket = () => {
    if (!socket) {
        const token = localStorage.getItem("token");

        socket = io(SOCKET_URL, {
            auth: {
                token: token
            },
            autoConnect: false
        })
    }
    return socket
}

const connectToSocket = () => {
    const s = getSocket()
    if (s && !s.connected) {
        s.connect()
    }
}

const disconnectSocket = () => {
    if (socket) {
        socket.disconnect()
        socket = null
    }
}

export {
    getSocket,
    connectToSocket,
    disconnectSocket,
    socket
}