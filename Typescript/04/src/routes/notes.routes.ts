import { Router } from "express"
import { createNote, getNoteController } from "../controllers/notes.controller.js"
import { asyncHandler } from "../utils/error.utils.js"

const router = Router()

/**
 * POST /api/notes
 * req.body: { title: string, content: string }
 */
router.post("/", asyncHandler(createNote))

/**
 * GET /api/notes/:id
 */
router.get("/:id", asyncHandler<{ id: string }>(getNoteController))

export default router