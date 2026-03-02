import getData from "../utils/getData.js";
import incomingJSONParse from "../utils/incomingJSONParse.js";
import sendResponse from "../utils/sendResponse.js";
import uploadNewData from "../utils/uploadNewData.js";

export async function handleGet(res) {
  const data = await getData()
  const content = JSON.stringify(data)
  sendResponse(res, 200, 'application/json', content)
}  

export async function handlePost(req, res) {
  try{
      const incomingJSON = await incomingJSONParse(req, res)
      return await uploadNewData(incomingJSON)
    } catch(err) {
      console.log(err)
    return []
  }
}  