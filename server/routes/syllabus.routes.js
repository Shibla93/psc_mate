import { Router } from "express";
import { getSubjects, getSyllabus } from "../controllers/syllabus.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);
router.get("/", getSyllabus);
router.get("/subjects", getSubjects);

export default router;
