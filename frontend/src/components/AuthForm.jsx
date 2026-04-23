"use client";

import { useState } from "react";

const AuthForm = ({ type, onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await onSubmit(form);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl bg-white p-8 shadow-card">
      {type === "signup" && (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Full Name</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Amina Rahman"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-coral"
            required
          />
        </label>
      )}

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="student@example.com"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-coral"
          required
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Minimum 6 characters"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-coral"
          required
        />
      </label>

      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-2xl bg-ink px-4 py-3 font-semibold text-white transition hover:bg-coral disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Please wait..." : type === "signup" ? "Create account" : "Login"}
      </button>
    </form>
  );
};

export default AuthForm;
