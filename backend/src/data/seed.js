import dotenv from "dotenv";
import { connectDatabase } from "../config/db.js";
import CareerTemplate from "../models/CareerTemplate.js";
import Skill from "../models/Skill.js";
import { careerTemplates, skillSeed } from "./seedData.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDatabase();

    await CareerTemplate.deleteMany();
    await Skill.deleteMany();

    await CareerTemplate.insertMany(careerTemplates);
    await Skill.insertMany(skillSeed);

    console.log("Seed data inserted successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();
