import OpenAI from "openai";

const buildFallbackBullets = ({ careerPath, skills = [], projects = [], experience = [] }) => {
  const skillText = skills.slice(0, 4).join(", ") || "relevant technical and communication skills";
  const firstProject = projects[0]?.title || "student projects";
  const firstExperience = experience[0]?.role || "hands-on learning";

  return [
    `Applied ${skillText} to create practical ${careerPath.toLowerCase()} solutions in ${firstProject}.`,
    `Demonstrated initiative by translating classroom knowledge into measurable outcomes through ${firstExperience}.`,
    `Collaborated, learned quickly, and documented work clearly to support entry-level ${careerPath.toLowerCase()} responsibilities.`
  ];
};

export const generateAIBullets = async (cvData) => {
  if (!process.env.OPENAI_API_KEY) {
    return {
      source: "fallback",
      bullets: buildFallbackBullets(cvData)
    };
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `You are helping a student create an ATS-friendly CV for the role "${cvData.careerPath}".
Generate exactly 3 concise resume bullet points.
Use a professional tone, beginner-friendly impact statements, and no markdown.
Student data: ${JSON.stringify(cvData)}`;

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: prompt
    });

    const text = response.output_text || "";
    const bullets = text
      .split("\n")
      .map((line) => line.replace(/^[-*\d.\s]+/, "").trim())
      .filter(Boolean)
      .slice(0, 3);

    return {
      source: "openai",
      bullets: bullets.length ? bullets : buildFallbackBullets(cvData)
    };
  } catch (error) {
    return {
      source: "fallback",
      bullets: buildFallbackBullets(cvData),
      note: `OpenAI fallback used: ${error.message}`
    };
  }
};
