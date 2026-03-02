import fs from "node:fs/promises"
import path from "node:path"
import getData from "./getData.js"

export default async function uploadNewData(incomingData){
    try {
        let oldData = await getData()
        const dataPath = path.join("db", "db.json")

        const lastId = oldData.length ? oldData[oldData.length - 1].id : 0
        const newDataWithId = { id: lastId + 1, ...incomingData }
        
        const addData = [...oldData, newDataWithId]
        const fsData = await fs.writeFile(dataPath, JSON.stringify(addData, null, 2))
        return fsData
    } catch(err) {
        console.log(err)
    }   
}