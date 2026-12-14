"use client";

import { useState } from "react";

export default function OrganizationsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          FOR ORGANIZATIONS
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Register Your Organization
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Submit your organization for verification. Once approved by Admin, you
          can publish internships and shortlist applicants.
        </p>

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:mt-8 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                PENDING ADMIN APPROVAL
              </span>
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                Organization Submitted!
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Your organization is in the verification queue. You will receive
                an email once Admin approves your account.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Organization Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. NovaTech Labs"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="hr@novatech.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Website / LinkedIn *
                  </label>
                  <input
                    required
                    type="url"
                    placeholder="https://novatech.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Organization Type
                </label>
                <select className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none">
                  <option>Startup</option>
                  <option>Company / Enterprise</option>
                  <option>NGO / Non-profit</option>
                  <option>Educational Institution</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  About Organization *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Briefly describe what your organization does..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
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
