import { Router } from "express";
import {
  createNote,
  deleteNote,
  getNotes,
  updateNote,
} from "../controllers/bookmarkNote.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import {
  createNoteSchema,
  updateNoteSchema,
} from "../validators/content.validator.js";

const router = Router();

router.use(protect);
router.get("/", getNotes);
router.post("/", validateBody(createNoteSchema), createNote);
router.patch("/:id", validateBody(updateNoteSchema), updateNote);
router.delete("/:id", deleteNote);

export default router;
