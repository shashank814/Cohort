import os from "os"
import path from "path"

export const HOME_DIR = os.homedir()       // C:\Users\SHASHANK
export const CONFIG_DIR = path.join(HOME_DIR, ".beta")  // C:\Users\SHASHANK/.beta
