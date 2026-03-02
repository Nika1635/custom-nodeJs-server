import sendResponse from "./sendResponse.js"

export default async function incomingJSONParse(req, res){

    let incomingData = ''

    for await (const chunk of req){
        incomingData += chunk.toString()
    }

    try {
        const dataObj = JSON.parse(incomingData)
        console.log("Parsed:", dataObj)
        sendResponse(res, 201, 'application/json', JSON.stringify(dataObj))
        return dataObj

    } catch(err) {
        console.log(err)
        sendResponse(res, 400, 'application/json', JSON.stringify({
            error: "Invalid JSON"
        }))
    }
}