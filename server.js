import { createServer } from 'node:http'
import { Server } from 'socket.io'

import express from 'express'

const app = express()
app.use(express.static('public'))

const server = createServer(app)
const io = new Server(server)

async function _getUserSocket(nickname) {
    const sockets = await io.fetchSockets()
	const socket = sockets.find(socket => socket.nickname === nickname)
	return socket
}

const port = 3000
server.listen(port, () => {
	console.log(`server running at http://localhost:${port}`)
})
