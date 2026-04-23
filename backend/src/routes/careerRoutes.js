import express from "express";
import { getCareerSuggestions, getCareerTemplates } from "../controllers/careerController.js";

const router = express.Router();

router.get("/", getCareerTemplates);
router.get("/:careerName/suggestions", getCareerSuggestions);

export default router;
