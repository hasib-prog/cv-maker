import Link from "next/link";

const featureCards = [
  {
    title: "Career-based guidance",
    description: "Pick a career path and instantly unlock curated skills, project ideas, and ATS keywords."
  },
  {
    title: "AI bullet generation",
    description: "Turn simple project details into polished resume bullet points with OpenAI or a free fallback."
  },
  {
    title: "ATS score and job match",
    description: "Measure completeness, compare against job descriptions, and spot missing keywords."
  }
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2.5rem] bg-hero px-6 py-14 shadow-card sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal">Free Student CV Platform</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-tight text-ink sm:text-6xl">
              CareerCV helps students build job-ready CVs with confidence
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
              Create an ATS-friendly CV, get career-specific guidance, generate stronger bullet points, and export a professional PDF in minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/signup" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-coral">
                Start for free
              </Link>
              <Link href="/login" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700">
                Login
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral">What students get</p>
            <div className="mt-5 space-y-4">
              {featureCards.map((feature) => (
                <div key={feature.title} className="rounded-3xl bg-mist p-4">
                  <h2 className="text-lg font-semibold text-ink">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {["Software Engineer", "Marketing Manager", "Pharmacist", "Cybersecurity Analyst"].map((career) => (
          <div key={career} className="rounded-3xl bg-white p-5 shadow-card">
            <p className="text-sm font-semibold text-teal">{career}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tailored skills, projects, and ATS-friendly suggestions built for this path.
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
