import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    careerPath: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: "General"
    }
  },
  {
    timestamps: true
  }
);

const Skill = mongoose.model("Skill", skillSchema);

export default Skill;
