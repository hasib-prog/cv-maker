import CareerTemplate from "../models/CareerTemplate.js";
import Skill from "../models/Skill.js";
import { catchAsync } from "../utils/catchAsync.js";

export const getCareerTemplates = catchAsync(async (req, res) => {
  const careers = await CareerTemplate.find().sort({ name: 1 });
  res.json(careers);
});

export const getCareerSuggestions = catchAsync(async (req, res) => {
  const careerName = req.params.careerName;
  const template = await CareerTemplate.findOne({ name: careerName });
  const skills = await Skill.find({ careerPath: careerName }).sort({ name: 1 });

  if (!template) {
    res.status(404);
    throw new Error("Career path not found.");
  }

  res.json({
    career: template.name,
    suggestedSkills: [...new Set([...template.suggestedSkills, ...skills.map((skill) => skill.name)])],
    suggestedProjects: template.suggestedProjects,
    keywords: template.keywords
  });
});
