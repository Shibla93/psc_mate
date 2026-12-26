import { Router } from "express";
import {
  completeRevision,
  createRevision,
  deleteRevision,
  getRevisions,
  updateRevision,
} from "../controllers/revision.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import {
  completeRevisionSchema,
  createRevisionSchema,
  updateRevisionSchema,
} from "../validators/revision.validator.js";

const router = Router();

router.use(protect);
router.get("/", getRevisions);
router.post("/", validateBody(createRevisionSchema), createRevision);
router.post(
  "/:id/complete",
  validateBody(completeRevisionSchema),
  completeRevision
);
router.patch("/:id", validateBody(updateRevisionSchema), updateRevision);
router.delete("/:id", deleteRevision);

export default router;
