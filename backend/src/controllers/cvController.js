import CV from "../models/CV.js";
import CareerTemplate from "../models/CareerTemplate.js";
import { catchAsync } from "../utils/catchAsync.js";
import { analyzeCV } from "../services/analysisService.js";
import { generateAIBullets } from "../services/openaiService.js";

const enrichCvAnalysis = async (cvPayload, jobDescription = "") => {
  const careerTemplate = await CareerTemplate.findOne({ name: cvPayload.careerPath });

  return analyzeCV({
    cv: cvPayload,
    keywords: careerTemplate?.keywords || [],
    jobDescription
  });
};

export const createCV = catchAsync(async (req, res) => {
  const analysis = await enrichCvAnalysis(req.body);

  const cv = await CV.create({
    ...req.body,
    user: req.user._id,
    atsScore: analysis.atsScore,
    analysis
  });

  res.status(201).json(cv);
});

export const getCVs = catchAsync(async (req, res) => {
  const cvs = await CV.find({ user: req.user._id }).sort({ updatedAt: -1 });
  res.json(cvs);
});

export const getCVById = catchAsync(async (req, res) => {
  const cv = await CV.findOne({ _id: req.params.id, user: req.user._id });

  if (!cv) {
    res.status(404);
    throw new Error("CV not found.");
  }

  res.json(cv);
});

export const updateCV = catchAsync(async (req, res) => {
  const existingCV = await CV.findOne({ _id: req.params.id, user: req.user._id });

  if (!existingCV) {
    res.status(404);
    throw new Error("CV not found.");
  }

  const analysis = await enrichCvAnalysis(req.body);

  const updatedCV = await CV.findByIdAndUpdate(
    req.params.id,
    {
      ...req.body,
      user: req.user._id,
      atsScore: analysis.atsScore,
      analysis
    },
    { new: true, runValidators: true }
  );

  res.json(updatedCV);
});

export const deleteCV = catchAsync(async (req, res) => {
  const cv = await CV.findOneAndDelete({ _id: req.params.id, user: req.user._id });

  if (!cv) {
    res.status(404);
    throw new Error("CV not found.");
  }

  res.json({ message: "CV deleted successfully." });
});

export const generateCvBullets = catchAsync(async (req, res) => {
  const result = await generateAIBullets(req.body);
  res.json(result);
});

export const analyzeCvAgainstJob = catchAsync(async (req, res) => {
  const { cv, jobDescription } = req.body;
  const result = await enrichCvAnalysis(cv, jobDescription);
  res.json(result);
});
