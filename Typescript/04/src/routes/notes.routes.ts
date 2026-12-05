import { Router } from "express"
import { createNote } from "../controllers/notes.controller.js"

const router = Router()


router.post("/", createNote)


export default router