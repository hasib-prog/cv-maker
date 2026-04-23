"use client";

import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();

  return (
    <div className="mx-auto grid max-w-5xl gap-8 py-10 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal">Welcome back</p>
        <h1 className="mt-4 font-display text-5xl font-bold text-ink">Continue building your next opportunity</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Login to open your saved CVs, improve ATS scores, and export fresh PDFs.
        </p>
      </div>

      <div>
        <AuthForm type="login" onSubmit={login} />
        <p className="mt-4 text-center text-sm text-slate-500">
          Need an account? <Link href="/signup" className="font-semibold text-coral">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
