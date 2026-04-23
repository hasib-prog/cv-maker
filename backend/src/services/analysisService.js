const normalizeWords = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+\s.#-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2);
};

export const analyzeCV = ({ cv, keywords = [], jobDescription = "" }) => {
  const cvText = [
    cv.personalInfo?.summary,
    cv.skills?.join(" "),
    cv.projects?.map((project) => `${project.title} ${project.description} ${project.bullets?.join(" ")}`).join(" "),
    cv.experience?.map((item) => `${item.role} ${item.company} ${item.bullets?.join(" ")}`).join(" "),
    cv.education?.map((item) => `${item.institution} ${item.degree} ${item.details}`).join(" ")
  ]
    .filter(Boolean)
    .join(" ");

  const sourceKeywords = keywords.length ? keywords : normalizeWords(jobDescription);
  const uniqueKeywords = [...new Set(sourceKeywords.map((word) => word.toLowerCase()))];

  const matchedKeywords = uniqueKeywords.filter((keyword) => cvText.toLowerCase().includes(keyword));
  const missingKeywords = uniqueKeywords.filter((keyword) => !cvText.toLowerCase().includes(keyword));

  const completionChecks = [
    Boolean(cv.personalInfo?.fullName),
    Boolean(cv.personalInfo?.email),
    Boolean(cv.personalInfo?.summary),
    (cv.education || []).length > 0,
    (cv.skills || []).length >= 3,
    (cv.projects || []).length > 0
  ];

  const completionScore = (completionChecks.filter(Boolean).length / completionChecks.length) * 50;
  const keywordScore = uniqueKeywords.length ? (matchedKeywords.length / uniqueKeywords.length) * 50 : 35;
  const atsScore = Math.round(completionScore + keywordScore);

  const suggestions = [];

  if ((cv.skills || []).length < 5) {
    suggestions.push("Add a few more skills to improve ATS keyword coverage.");
  }

  if (!(cv.personalInfo?.summary || "").trim()) {
    suggestions.push("Write a short professional summary to help recruiters understand your profile quickly.");
  }

  if ((cv.projects || []).length === 0) {
    suggestions.push("Add at least one project to show practical experience, especially as a student.");
  }

  if (missingKeywords.length > 0) {
    suggestions.push("Consider naturally adding missing job description keywords where they truly match your experience.");
  }

  return {
    atsScore: Math.min(100, atsScore),
    matchedKeywords,
    missingKeywords,
    suggestions
  };
};
