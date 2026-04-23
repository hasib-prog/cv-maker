"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { careerApi, cvApi } from "@/lib/api";
import { emptyCv, templateOptions } from "@/lib/defaults";
import { useAuth } from "@/context/AuthContext";
import CareerCard from "@/components/CareerCard";
import CVPreview from "@/components/CVPreview";

const SectionCard = ({ title, children, description }) => (
  <section className="rounded-3xl bg-white p-5 shadow-card">
    <div className="mb-4">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
    </div>
    <div className="space-y-4">{children}</div>
  </section>
);

const inputClassName =
  "w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-coral";

const textAreaClassName = `${inputClassName} min-h-28`;

const BuilderWorkspace = ({ cvId = null }) => {
  const { token, user } = useAuth();
  const router = useRouter();
  const [cv, setCv] = useState(() => ({
    ...emptyCv,
    personalInfo: {
      ...emptyCv.personalInfo,
      email: user?.email || ""
    }
  }));
  const [careers, setCareers] = useState([]);
  const [suggestions, setSuggestions] = useState({ suggestedSkills: [], suggestedProjects: [], keywords: [] });
  const [jobDescription, setJobDescription] = useState("");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [status, setStatus] = useState({ loading: true, saving: false, message: "" });

  useEffect(() => {
    const loadPageData = async () => {
      try {
        const careerList = await careerApi.list();
        setCareers(careerList);

        if (cvId) {
          const existingCv = await cvApi.getById(cvId, token);
          setCv(existingCv);
          const suggestionData = await careerApi.suggestions(existingCv.careerPath);
          setSuggestions(suggestionData);
          setAnalysisResult(existingCv.analysis);
        } else {
          const suggestionData = await careerApi.suggestions(emptyCv.careerPath);
          setSuggestions(suggestionData);
        }
      } catch (error) {
        setStatus((previous) => ({ ...previous, message: error.message }));
      } finally {
        setStatus((previous) => ({ ...previous, loading: false }));
      }
    };

    if (token) {
      loadPageData();
    }
  }, [cvId, token]);

  useEffect(() => {
    if (!user) {
      return;
    }

    setCv((previous) => ({
      ...previous,
      personalInfo: {
        ...previous.personalInfo,
        email: previous.personalInfo.email || user.email
      }
    }));
  }, [user]);

  const setPersonalInfo = (field, value) => {
    setCv((previous) => ({
      ...previous,
      personalInfo: {
        ...previous.personalInfo,
        [field]: value
      }
    }));
  };

  const updateArrayItem = (section, index, field, value) => {
    setCv((previous) => {
      const nextArray = [...previous[section]];
      nextArray[index] = { ...nextArray[index], [field]: value };
      return { ...previous, [section]: nextArray };
    });
  };

  const addArrayItem = (section, item) => {
    setCv((previous) => ({
      ...previous,
      [section]: [...previous[section], item]
    }));
  };

  const removeArrayItem = (section, index) => {
    setCv((previous) => ({
      ...previous,
      [section]: previous[section].filter((_, itemIndex) => itemIndex !== index)
    }));
  };

  const chooseCareer = async (careerName) => {
    setCv((previous) => ({ ...previous, careerPath: careerName }));
    const suggestionData = await careerApi.suggestions(careerName);
    setSuggestions(suggestionData);
  };

  const handleSkillChange = (value) => {
    const skills = value
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    setCv((previous) => ({ ...previous, skills }));
  };

  const projectTechString = useMemo(
    () => cv.projects.map((project) => (project.technologies || []).join(", ")),
    [cv.projects]
  );

  const saveCv = async () => {
    setStatus((previous) => ({ ...previous, saving: true, message: "" }));

    try {
      const payload = { ...cv };
      const savedCv = cvId ? await cvApi.update(cvId, payload, token) : await cvApi.create(payload, token);

      startTransition(() => {
        setCv(savedCv);
        setAnalysisResult(savedCv.analysis);
      });

      if (!cvId) {
        router.push(`/builder/${savedCv._id}`);
      }

      setStatus({ loading: false, saving: false, message: "CV saved successfully." });
    } catch (error) {
      setStatus({ loading: false, saving: false, message: error.message });
    }
  };

  const handleGenerateBullets = async (projectIndex) => {
    try {
      const result = await cvApi.generateBullets(cv, token);
      updateArrayItem("projects", projectIndex, "bullets", result.bullets);
      setStatus((previous) => ({
        ...previous,
        message: `AI suggestions ready (${result.source}).`
      }));
    } catch (error) {
      setStatus((previous) => ({ ...previous, message: error.message }));
    }
  };

  const checkJobMatch = async () => {
    try {
      const result = await cvApi.analyzeJobMatch({ cv, jobDescription }, token);
      setAnalysisResult(result);
      setStatus((previous) => ({ ...previous, message: "ATS and job match analysis updated." }));
    } catch (error) {
      setStatus((previous) => ({ ...previous, message: error.message }));
    }
  };

  const exportPdf = async () => {
    if (!cv._id && !cvId) {
      setStatus((previous) => ({
        ...previous,
        message: "Save the CV first before exporting to PDF."
      }));
      return;
    }

    try {
      const fileBlob = await cvApi.downloadPdf(cv._id || cvId, token);
      const url = window.URL.createObjectURL(fileBlob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${cv.title || "career-cv"}.pdf`;
      anchor.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      setStatus((previous) => ({ ...previous, message: error.message }));
    }
  };

  if (status.loading) {
    return <div className="py-16 text-center text-slate-600">Preparing the CV builder...</div>;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <SectionCard title="Career Path Selection" description="Choose a target role to unlock smart suggestions.">
          <div className="grid gap-4 md:grid-cols-2">
            {careers.map((career) => (
              <CareerCard
                key={career._id}
                career={career}
                selected={cv.careerPath === career.name}
                onPick={chooseCareer}
              />
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Basic Settings">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">CV Title</span>
              <input
                className={inputClassName}
                value={cv.title}
                onChange={(event) => setCv((previous) => ({ ...previous, title: event.target.value }))}
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Template</span>
              <select
                className={inputClassName}
                value={cv.template}
                onChange={(event) => setCv((previous) => ({ ...previous, template: event.target.value }))}
              >
                {templateOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </SectionCard>

        <SectionCard title="Personal Information">
          <div className="grid gap-4 md:grid-cols-2">
            <input className={inputClassName} placeholder="Full name" value={cv.personalInfo.fullName} onChange={(event) => setPersonalInfo("fullName", event.target.value)} />
            <input className={inputClassName} placeholder="Email" value={cv.personalInfo.email} onChange={(event) => setPersonalInfo("email", event.target.value)} />
            <input className={inputClassName} placeholder="Phone" value={cv.personalInfo.phone} onChange={(event) => setPersonalInfo("phone", event.target.value)} />
            <input className={inputClassName} placeholder="Location" value={cv.personalInfo.location} onChange={(event) => setPersonalInfo("location", event.target.value)} />
            <input className={inputClassName} placeholder="LinkedIn URL" value={cv.personalInfo.linkedin} onChange={(event) => setPersonalInfo("linkedin", event.target.value)} />
            <input className={inputClassName} placeholder="Portfolio URL" value={cv.personalInfo.portfolio} onChange={(event) => setPersonalInfo("portfolio", event.target.value)} />
          </div>
          <textarea className={textAreaClassName} placeholder="Write a 2-3 sentence summary..." value={cv.personalInfo.summary} onChange={(event) => setPersonalInfo("summary", event.target.value)} />
        </SectionCard>

        <SectionCard title="Education">
          {cv.education.map((item, index) => (
            <div key={`education-${index}`} className="grid gap-4 rounded-3xl border border-slate-100 p-4 md:grid-cols-2">
              <input className={inputClassName} placeholder="Institution" value={item.institution} onChange={(event) => updateArrayItem("education", index, "institution", event.target.value)} />
              <input className={inputClassName} placeholder="Degree / Program" value={item.degree} onChange={(event) => updateArrayItem("education", index, "degree", event.target.value)} />
              <input className={inputClassName} placeholder="Start date" value={item.startDate} onChange={(event) => updateArrayItem("education", index, "startDate", event.target.value)} />
              <input className={inputClassName} placeholder="End date" value={item.endDate} onChange={(event) => updateArrayItem("education", index, "endDate", event.target.value)} />
              <textarea className={`${textAreaClassName} md:col-span-2`} placeholder="Achievements, GPA, coursework, awards..." value={item.details} onChange={(event) => updateArrayItem("education", index, "details", event.target.value)} />
              {cv.education.length > 1 ? (
                <button type="button" onClick={() => removeArrayItem("education", index)} className="text-sm font-medium text-red-500">
                  Remove education entry
                </button>
              ) : null}
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              addArrayItem("education", {
                institution: "",
                degree: "",
                startDate: "",
                endDate: "",
                details: ""
              })
            }
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
          >
            Add education
          </button>
        </SectionCard>

        <SectionCard title="Skills" description="Enter skills separated by commas, or click a suggestion below.">
          <textarea
            className={textAreaClassName}
            value={cv.skills.join(", ")}
            onChange={(event) => handleSkillChange(event.target.value)}
            placeholder="JavaScript, React, Communication, Teamwork"
          />
          <div className="flex flex-wrap gap-2">
            {suggestions.suggestedSkills.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => {
                  if (!cv.skills.includes(skill)) {
                    setCv((previous) => ({ ...previous, skills: [...previous.skills, skill] }));
                  }
                }}
                className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-coral hover:text-white"
              >
                + {skill}
              </button>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Projects" description="Projects matter a lot for students. Show what you built, solved, or researched.">
          {cv.projects.map((project, index) => (
            <div key={`project-${index}`} className="space-y-4 rounded-3xl border border-slate-100 p-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input className={inputClassName} placeholder="Project title" value={project.title} onChange={(event) => updateArrayItem("projects", index, "title", event.target.value)} />
                <input
                  className={inputClassName}
                  placeholder="Technologies (comma separated)"
                  value={projectTechString[index] || ""}
                  onChange={(event) =>
                    updateArrayItem(
                      "projects",
                      index,
                      "technologies",
                      event.target.value.split(",").map((value) => value.trim()).filter(Boolean)
                    )
                  }
                />
              </div>
              <textarea className={textAreaClassName} placeholder="What problem did this project solve?" value={project.description} onChange={(event) => updateArrayItem("projects", index, "description", event.target.value)} />
              <textarea
                className={textAreaClassName}
                placeholder="Bullet points (one per line)"
                value={(project.bullets || []).join("\n")}
                onChange={(event) =>
                  updateArrayItem(
                    "projects",
                    index,
                    "bullets",
                    event.target.value.split("\n").map((value) => value.trim()).filter(Boolean)
                  )
                }
              />
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleGenerateBullets(index)}
                  className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink"
                >
                  Generate AI bullet points
                </button>
                {cv.projects.length > 1 ? (
                  <button type="button" onClick={() => removeArrayItem("projects", index)} className="rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-500">
                    Remove project
                  </button>
                ) : null}
              </div>
            </div>
          ))}
          <div>
            <p className="mb-2 text-sm font-medium text-slate-700">Beginner project ideas</p>
            <div className="space-y-2">
              {suggestions.suggestedProjects.map((idea) => (
                <div key={idea} className="rounded-2xl bg-sand/60 px-4 py-3 text-sm text-slate-700">
                  {idea}
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              addArrayItem("projects", {
                title: "",
                description: "",
                technologies: [],
                bullets: []
              })
            }
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
          >
            Add project
          </button>
        </SectionCard>

        <SectionCard title="Experience (Optional)">
          {cv.experience.map((item, index) => (
            <div key={`experience-${index}`} className="space-y-4 rounded-3xl border border-slate-100 p-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input className={inputClassName} placeholder="Role" value={item.role} onChange={(event) => updateArrayItem("experience", index, "role", event.target.value)} />
                <input className={inputClassName} placeholder="Company / Organization" value={item.company} onChange={(event) => updateArrayItem("experience", index, "company", event.target.value)} />
                <input className={inputClassName} placeholder="Start date" value={item.startDate} onChange={(event) => updateArrayItem("experience", index, "startDate", event.target.value)} />
                <input className={inputClassName} placeholder="End date" value={item.endDate} onChange={(event) => updateArrayItem("experience", index, "endDate", event.target.value)} />
              </div>
              <textarea
                className={textAreaClassName}
                placeholder="Bullet points (one per line)"
                value={(item.bullets || []).join("\n")}
                onChange={(event) =>
                  updateArrayItem(
                    "experience",
                    index,
                    "bullets",
                    event.target.value.split("\n").map((value) => value.trim()).filter(Boolean)
                  )
                }
              />
              <button type="button" onClick={() => removeArrayItem("experience", index)} className="text-sm font-medium text-red-500">
                Remove experience entry
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              addArrayItem("experience", {
                role: "",
                company: "",
                startDate: "",
                endDate: "",
                bullets: []
              })
            }
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
          >
            Add experience
          </button>
        </SectionCard>

        <SectionCard title="ATS Score Checker & Job Matching">
          <textarea
            className={textAreaClassName}
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            placeholder="Paste a job description here to compare your CV against it."
          />
          <button
            type="button"
            onClick={checkJobMatch}
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-coral"
          >
            Analyze CV
          </button>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl bg-mist p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">ATS Score</p>
              <p className="mt-2 text-3xl font-bold text-ink">{analysisResult?.atsScore ?? cv.atsScore ?? 0}</p>
            </div>
            <div className="rounded-3xl bg-mist p-4 md:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Matched Keywords</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {analysisResult?.matchedKeywords?.length ? analysisResult.matchedKeywords.join(", ") : "Run analysis to see keyword matches."}
              </p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-amber-100 bg-amber-50 p-4">
              <p className="font-semibold text-amber-800">Missing Keywords</p>
              <p className="mt-2 text-sm leading-6 text-amber-700">
                {analysisResult?.missingKeywords?.length ? analysisResult.missingKeywords.join(", ") : "No missing keywords yet."}
              </p>
            </div>
            <div className="rounded-3xl border border-teal/20 bg-teal/5 p-4">
              <p className="font-semibold text-teal">Smart Suggestions</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
                {(analysisResult?.suggestions || []).length
                  ? analysisResult.suggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)
                  : <li>Save or analyze your CV to get improvement tips.</li>}
              </ul>
            </div>
          </div>
        </SectionCard>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={saveCv}
            disabled={status.saving}
            className="rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink disabled:opacity-60"
          >
            {status.saving ? "Saving..." : "Save CV"}
          </button>
          <button
            type="button"
            onClick={exportPdf}
            className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-coral hover:text-coral"
          >
            Export as PDF
          </button>
        </div>

        {status.message ? <p className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-600 shadow-card">{status.message}</p> : null}
      </div>

      <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
        <SectionCard title="Live CV Preview" description="This updates in real time while you edit.">
          <CVPreview cv={cv} />
        </SectionCard>
      </div>
    </div>
  );
};

export default BuilderWorkspace;
