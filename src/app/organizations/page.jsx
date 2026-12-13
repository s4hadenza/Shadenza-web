"use client";

import { useState } from "react";

export default function OrganizationsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#050811] py-16 text-white">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          FOR ORGANIZATIONS
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white">
          Register Your Organization
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Submit your organization for verification. Once approved by Admin, you
          can publish internships and shortlist applicants.
        </p>

        <div className="mt-8 rounded-3xl border border-white/10 bg-[#0f172a]/70 p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                PENDING ADMIN APPROVAL
              </span>
              <h2 className="mt-4 text-xl font-bold text-white">
                Organization Submitted!
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Your organization is in the verification queue. You will receive
                an email once Admin approves your account.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Organization Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. NovaTech Labs"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="hr@novatech.com"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Website / LinkedIn *
                  </label>
                  <input
                    required
                    type="url"
                    placeholder="https://novatech.com"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Organization Type
                </label>
                <select className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none">
                  <option>Startup</option>
                  <option>Company / Enterprise</option>
                  <option>NGO / Non-profit</option>
                  <option>Educational Institution</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  About Organization *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Briefly describe what your organization does..."
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600 py-3 text-sm font-semibold text-white hover:brightness-110"
              >
                Submit for Verification
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
