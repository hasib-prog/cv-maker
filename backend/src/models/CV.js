import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    institution: String,
    degree: String,
    startDate: String,
    endDate: String,
    details: String
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    technologies: [String],
    bullets: [String]
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    role: String,
    company: String,
    startDate: String,
    endDate: String,
    bullets: [String]
  },
  { _id: false }
);

const cvSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true
    },
    careerPath: {
      type: String,
      required: true
    },
    template: {
      type: String,
      enum: ["minimal", "modern", "professional"],
      default: "minimal"
    },
    personalInfo: {
      fullName: String,
      email: String,
      phone: String,
      location: String,
      linkedin: String,
      portfolio: String,
      summary: String
    },
    education: {
      type: [educationSchema],
      default: []
    },
    skills: {
      type: [String],
      default: []
    },
    projects: {
      type: [projectSchema],
      default: []
    },
    experience: {
      type: [experienceSchema],
      default: []
    },
    atsScore: {
      type: Number,
      default: 0
    },
    analysis: {
      missingKeywords: {
        type: [String],
        default: []
      },
      matchedKeywords: {
        type: [String],
        default: []
      },
      suggestions: {
        type: [String],
        default: []
      }
    }
  },
  {
    timestamps: true
  }
);

const CV = mongoose.model("CV", cvSchema);

export default CV;
