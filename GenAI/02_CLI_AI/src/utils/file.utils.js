import fs from "fs/promises"
import { CONFIG_DIR, HOME_DIR } from "./constant.js"
import path from "path"
import axios from "axios"


/**
 * Return the content of the settings file ( create if it doesn't exist )
 */
export async function getSettingsFile() {
    
    try {
        await fs.access(CONFIG_DIR)
    } catch (err) {
        // create new folders or nested folders
        await fs.mkdir(CONFIG_DIR, { recursive: true })
    }

    /**
     * Creates the complete file path by joining the config directory with settings.json
     */
    const settingsFilePath = path.join(CONFIG_DIR, "settings.json")

    try {
        await fs.access(settingsFilePath)

        const content = await fs.readFile(settingsFilePath, "utf-8")
        return JSON.parse(content)

    } catch (error) {
        /**
         * Creates the file with an empty JSON object {}. If the file already exists, it overwrites its content.
         */
        await fs.writeFile(settingsFilePath, JSON.stringify({}))
        return {}
    }
}




/**
 * Save API key to the settings file
 */
export async function saveApiKey(apiKey) {
    // Creates the complete path to settings.json.
    const settingsFilePath = path.join(CONFIG_DIR, "settings.json")

    const settingsContent = await getSettingsFile()


    // Update settings file with previous data and apiKey
    await fs.writeFile(settingsFilePath, JSON.stringify({
        ...settingsContent,
        apiKey
    }))
}



/**
 * Get API key from the settings file
 */
export async function getApiKey() {
    const settings = await getSettingsFile()
    const apiKey = settings.apiKey || null

    if (!apiKey) {
        return {
            error: "API key not found in settings file"
        }
    }

    try {
        // listing different models
        const response = await axios.get("https://api.groq.com/openai/v1/models", {
            headers: {
                "Authorization": `Bearer ${apiKey}`
            }
        })

        return {
            apiKey
        }

    } catch (err) {
        return {
            error: "Invalid API key"
        }
    }

}