"use client";

import clsx from "clsx";
import { useDeferredValue } from "react";

const templateClassMap = {
  minimal: {
    wrapper: "bg-white text-slate-800",
    accent: "text-slate-900",
    sidebar: "border-slate-200"
  },
  modern: {
    wrapper: "bg-slate-950 text-slate-100",
    accent: "text-coral",
    sidebar: "border-slate-700"
  },
  professional: {
    wrapper: "bg-[#fdfcf7] text-slate-800",
    accent: "text-teal",
    sidebar: "border-teal/20"
  }
};

const PreviewSection = ({ title, children, accentClass }) => (
  <section className="space-y-2">
    <h3 className={clsx("text-sm font-bold uppercase tracking-[0.2em]", accentClass)}>{title}</h3>
    {children}
  </section>
);

const CVPreview = ({ cv }) => {
  const deferredCv = useDeferredValue(cv);
  const template = templateClassMap[deferredCv.template] || templateClassMap.minimal;

  return (
    <div className={clsx("rounded-[2rem] border p-6 shadow-card", template.wrapper)}>
      <header className={clsx("border-b pb-4", template.sidebar)}>
        <h2 className="font-display text-3xl font-bold">{deferredCv.personalInfo.fullName || "Your Name"}</h2>
        <p className="mt-2 text-sm leading-6 opacity-80">
          {[
            deferredCv.personalInfo.email,
            deferredCv.personalInfo.phone,
            deferredCv.personalInfo.location
          ]
            .filter(Boolean)
            .join(" • ") || "Email • Phone • Location"}
        </p>
        <p className="mt-3 text-sm leading-6 opacity-90">
          {deferredCv.personalInfo.summary || "Your professional summary will appear here as you type."}
        </p>
      </header>

      <div className="mt-6 space-y-5">
        <PreviewSection title="Skills" accentClass={template.accent}>
          <p className="text-sm leading-6">
            {deferredCv.skills.length ? deferredCv.skills.join(" • ") : "Skills will appear here."}
          </p>
        </PreviewSection>

        <PreviewSection title="Education" accentClass={template.accent}>
          <div className="space-y-3 text-sm">
            {deferredCv.education.map((item, index) => (
              <div key={`${item.institution}-${index}`}>
                <p className="font-semibold">{item.degree || "Degree"} | {item.institution || "Institution"}</p>
                <p className="opacity-80">{item.startDate || "Start"} - {item.endDate || "End"}</p>
                <p className="opacity-90">{item.details || "Extra academic details"}</p>
              </div>
            ))}
          </div>
        </PreviewSection>

        <PreviewSection title="Projects" accentClass={template.accent}>
          <div className="space-y-4 text-sm">
            {deferredCv.projects.map((project, index) => (
              <div key={`${project.title}-${index}`}>
                <p className="font-semibold">{project.title || "Project title"}</p>
                <p className="opacity-90">{project.description || "Short project description"}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {(project.bullets || []).map((bullet, bulletIndex) => (
                    <li key={`${bullet}-${bulletIndex}`}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </PreviewSection>

        {deferredCv.experience.length ? (
          <PreviewSection title="Experience" accentClass={template.accent}>
            <div className="space-y-4 text-sm">
              {deferredCv.experience.map((item, index) => (
                <div key={`${item.company}-${index}`}>
                  <p className="font-semibold">{item.role || "Role"} | {item.company || "Company"}</p>
                  <p className="opacity-80">{item.startDate || "Start"} - {item.endDate || "End"}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {(item.bullets || []).map((bullet, bulletIndex) => (
                      <li key={`${bullet}-${bulletIndex}`}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </PreviewSection>
        ) : null}
      </div>
    </div>
  );
};

export default CVPreview;
