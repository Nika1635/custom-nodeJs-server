import fs from "node:fs/promises"
import path from "node:path"

export default async function getData(){
    try{
        const JSONPath = path.join("db", "db.json")
        const readJSON = await fs.readFile(JSONPath)
        const parseJSON = JSON.parse(readJSON)
        return parseJSON
    } catch(err) {
        console.log(err)
        return []
    }
}