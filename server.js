import http from "node:http"
import serveStatic from "./utils/serveStatic.js"
import { handleGet, handlePost } from "./handlers/methodHandler.js"

const PORT = 8000
const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {

    if (req.url === '/api') {
        if (req.method === 'GET') {
            return await handleGet(res)
        }
        else if (req.method === 'POST') {
            return await handlePost(req, res)
        }
    }
    else if (!req.url.startsWith('/api')) {
        return await serveStatic(res, req, __dirname)
    }
})

server.listen(PORT, () => {
    console.log("123")
})