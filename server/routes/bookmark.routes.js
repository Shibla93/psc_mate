import { Router } from "express";
import {
  getBookmarks,
  toggleBookmark,
} from "../controllers/bookmarkNote.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { toggleBookmarkSchema } from "../validators/content.validator.js";

const router = Router();

router.use(protect);
router.get("/", getBookmarks);
router.post("/toggle", validateBody(toggleBookmarkSchema), toggleBookmark);

export default router;
