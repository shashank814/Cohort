import initGraph from "./ai/graph/graph.js";
import { getApiKey, getSettingsFile, saveApiKey } from "./utils/file.utils.js";
import rl from "./utils/readline.js"

async function main() {
    const settings = await getSettingsFile()

    if(!settings.apiKey) {

        const apiKey = await rl.question("Please enter your api key: ")
        await saveApiKey(apiKey)
    }
    
    const response = await getApiKey()
    
    if(response.error) {
        console.log("Invalid or Expired API Key");
        
        const apiKey = await rl.question("Please enter your api key: ")
        await saveApiKey(apiKey)
        return main()
    }

    const apiKey = response.apiKey

    await initGraph()
    
    rl.close()
}

export default main