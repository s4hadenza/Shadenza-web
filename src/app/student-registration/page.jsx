"use client";

import { useState } from "react";
import Link from "next/link";

export default function StudentRegistrationPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#050811] py-16 text-white">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          FOR STUDENTS
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white">
          Student Registration
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Create your profile to browse and apply for verified internships.
        </p>

        <div className="mt-8 rounded-3xl border border-white/10 bg-[#0f172a]/70 p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <h2 className="text-xl font-bold text-white">
                Profile Ready!
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Once Supabase Auth is connected, your student account will be
                created and you can apply to internships immediately.
              </p>
              <Link
                href="/internships"
                className="mt-6 inline-block rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white"
              >
                Browse Internships
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Aarav Sharma"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="aarav@college.edu"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Education / College *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. B.Tech Computer Science, 3rd Year"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Skills (comma separated) *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. React, JavaScript, Figma, Python"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bengaluru / Remote"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Resume / Portfolio URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600 py-3 text-sm font-semibold text-white hover:brightness-110"
              >
                Create Student Account
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
