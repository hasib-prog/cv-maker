export const emptyCv = {
  title: "My Student CV",
  careerPath: "Software Engineer",
  template: "minimal",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
    summary: ""
  },
  education: [
    {
      institution: "",
      degree: "",
      startDate: "",
      endDate: "",
      details: ""
    }
  ],
  skills: [],
  projects: [
    {
      title: "",
      description: "",
      technologies: [],
      bullets: []
    }
  ],
  experience: [],
  atsScore: 0,
  analysis: {
    missingKeywords: [],
    matchedKeywords: [],
    suggestions: []
  }
};

export const templateOptions = [
  { value: "minimal", label: "Minimal" },
  { value: "modern", label: "Modern" },
  { value: "professional", label: "Professional" }
];
