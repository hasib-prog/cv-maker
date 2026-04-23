import express from "express";
import { body } from "express-validator";
import {
  analyzeCvAgainstJob,
  createCV,
  deleteCV,
  generateCvBullets,
  getCVById,
  getCVs,
  updateCV
} from "../controllers/cvController.js";
import { exportCVPdf } from "../controllers/pdfController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateMiddleware.js";

const router = express.Router();

const cvValidationRules = [
  body("title").trim().notEmpty().withMessage("CV title is required."),
  body("careerPath").trim().notEmpty().withMessage("Career path is required."),
  body("personalInfo.fullName").trim().notEmpty().withMessage("Full name is required."),
  body("personalInfo.email").isEmail().withMessage("A valid personal email is required.")
];

router.use(protect);

router.get("/", getCVs);
router.post("/", cvValidationRules, validateRequest, createCV);
router.post("/generate-bullets", generateCvBullets);
router.post("/analyze-job-match", analyzeCvAgainstJob);
router.get("/:id", getCVById);
router.put("/:id", cvValidationRules, validateRequest, updateCV);
router.delete("/:id", deleteCV);
router.get("/:id/export-pdf", exportCVPdf);

export default router;
