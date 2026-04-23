"use client";

import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();

  return (
    <div className="mx-auto grid max-w-5xl gap-8 py-10 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral">Create your account</p>
        <h1 className="mt-4 font-display text-5xl font-bold text-ink">Start building a stronger student CV for free</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          CareerCV is designed for beginners, so you can move from a blank page to a polished, ATS-friendly CV step by step.
        </p>
      </div>

      <div>
        <AuthForm type="signup" onSubmit={signup} />
        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account? <Link href="/login" className="font-semibold text-coral">Login</Link>
        </p>
      </div>
    </div>
  );
}
