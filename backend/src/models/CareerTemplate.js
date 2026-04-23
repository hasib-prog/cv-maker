import mongoose from "mongoose";

const careerTemplateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true
    },
    description: {
      type: String,
      required: true
    },
    suggestedSkills: {
      type: [String],
      default: []
    },
    suggestedProjects: {
      type: [String],
      default: []
    },
    keywords: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

const CareerTemplate = mongoose.model("CareerTemplate", careerTemplateSchema);

export default CareerTemplate;
