import fs from "node:fs/promises"
import path from "node:path"
import sendResponse from "./sendResponse.js"
import getContentTypes from "./getContentType.js"
import getData from "./getData.js"

export default async function serveStatic(res, req, baseDir){
    const publicPath = path.join(baseDir, "markup")
    const resourcePath = path.join(publicPath, 
        req.url === "/" ? "index.html" : req.url
    )

    const ext = path.extname(resourcePath)
    const contentTypes = getContentTypes(ext)


    try{
        const serveContent = await fs.readFile(resourcePath)
        sendResponse(res, 200, contentTypes, serveContent)
    } catch(err) {
        if(err.code === "ENOENT") {
            const serveError = await fs.readFile(path.join(baseDir, "markup", "notFound.html"))
            sendResponse(res, 404, "text/html", serveError)
        } else {
            sendResponse(res, 500, "text/plain", "error")
        }
    }
}
