"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Sparkles, Target } from "lucide-react";
import { careerApi, cvApi } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

const DashboardView = () => {
  const { token, user } = useAuth();
  const [cvs, setCvs] = useState([]);
  const [careers, setCareers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [cvList, careerList] = await Promise.all([cvApi.list(token), careerApi.list()]);
        setCvs(cvList);
        setCareers(careerList);
      } catch (loadError) {
        setError(loadError.message);
      }
    };

    if (token) {
      loadDashboard();
    }
  }, [token]);

  const removeCv = async (id) => {
    try {
      await cvApi.remove(id, token);
      setCvs((previous) => previous.filter((cv) => cv._id !== id));
    } catch (removeError) {
      setError(removeError.message);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-hero p-8 shadow-card">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal">Student Dashboard</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">
            Build a stronger CV for your next {user?.name ? `${user.name.split(" ")[0]}'s` : "student"} opportunity
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-700">
            Choose a career path, get smart suggestions, generate bullet points, check ATS performance, and export a polished PDF.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/builder/new" className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-coral">
              Create a new CV
            </Link>
            <a href="#career-library" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">
              Browse career paths
            </a>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-5 shadow-card">
          <FileText className="text-coral" />
          <p className="mt-3 text-3xl font-bold text-ink">{cvs.length}</p>
          <p className="text-sm text-slate-500">Saved CVs</p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-card">
          <Target className="text-teal" />
          <p className="mt-3 text-3xl font-bold text-ink">
            {cvs.length ? Math.max(...cvs.map((cv) => cv.atsScore || 0)) : 0}
          </p>
          <p className="text-sm text-slate-500">Best ATS score</p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-card">
          <Sparkles className="text-amber-500" />
          <p className="mt-3 text-3xl font-bold text-ink">{careers.length}</p>
          <p className="text-sm text-slate-500">Career paths ready</p>
        </div>
      </section>

      <section className="rounded-[2rem] bg-white p-6 shadow-card">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Your CV Library</h2>
            <p className="text-sm text-slate-500">Open an existing CV or start a fresh one.</p>
          </div>
          <Link href="/builder/new" className="rounded-full bg-coral px-4 py-2 text-sm font-semibold text-white">
            New CV
          </Link>
        </div>

        {error ? <p className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

        <div className="grid gap-4 md:grid-cols-2">
          {cvs.length ? (
            cvs.map((cv) => (
              <div key={cv._id} className="rounded-3xl border border-slate-200 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{cv.careerPath}</p>
                <h3 className="mt-2 text-xl font-semibold text-ink">{cv.title}</h3>
                <p className="mt-2 text-sm text-slate-500">Template: {cv.template}</p>
                <p className="mt-1 text-sm text-slate-500">ATS score: {cv.atsScore || 0}</p>
                <div className="mt-4 flex gap-3">
                  <Link href={`/builder/${cv._id}`} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeCv(cv._id)}
                    className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-500 md:col-span-2">
              No CVs yet. Create your first one and start building.
            </div>
          )}
        </div>
      </section>

      <section id="career-library" className="rounded-[2rem] bg-white p-6 shadow-card">
        <h2 className="text-2xl font-semibold text-ink">Career Path Library</h2>
        <p className="mt-2 text-sm text-slate-500">These starter tracks come with curated skills, project ideas, and keywords.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {careers.map((career) => (
            <div key={career._id} className="rounded-3xl bg-mist p-5">
              <h3 className="text-lg font-semibold text-ink">{career.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{career.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DashboardView;
