export default function sendResponse(res, statusCode, contentType, load){
    res.statusCode = statusCode
    res.setHeader("Content-Type", contentType)
    res.end(load)
}