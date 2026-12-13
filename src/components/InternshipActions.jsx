"use client";

import { useState } from "react";
import { CheckCircle2, Flag, X } from "lucide-react";

export default function InternshipActions({ internshipTitle, organization }) {
  const [modal, setModal] = useState(null); // "apply" | "report" | null
  const [applied, setApplied] = useState(false);
  const [reported, setReported] = useState(false);

  const handleApply = (e) => {
    e.preventDefault();
    setApplied(true);
    setModal(null);
  };

  const handleReport = (e) => {
    e.preventDefault();
    setReported(true);
    setModal(null);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setModal("report")}
          disabled={reported}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-300 hover:bg-white/5 disabled:opacity-60"
        >
          <Flag className="h-3.5 w-3.5" />
          {reported ? "Reported" : "Report"}
        </button>

        {applied ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-6 py-2.5 text-sm font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" /> Application Submitted
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setModal("apply")}
            className="rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:brightness-110"
          >
            Apply Now
          </button>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {modal === "apply"
                  ? `Apply to ${organization}`
                  : "Report Internship"}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modal === "apply" ? (
              <form onSubmit={handleApply} className="mt-4 space-y-4">
                <p className="text-xs text-slate-400">
                  Role: <span className="text-white">{internshipTitle}</span>
                </p>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Resume / Portfolio Link *
                  </label>
                  <input
                    required
                    type="url"
                    placeholder="https://drive.google.com/..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Why are you a good fit? *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Briefly highlight your relevant skills or projects..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600 py-2.5 text-sm font-semibold text-white hover:brightness-110"
                >
                  Submit Application
                </button>
              </form>
            ) : (
              <form onSubmit={handleReport} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Reason for reporting *
                  </label>
                  <select className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none">
                    <option>Misleading or fake listing</option>
                    <option>Asking for money / registration fee</option>
                    <option>Inappropriate content</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Additional details
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share any details for our Admin team..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-rose-500 py-2.5 text-sm font-semibold text-white hover:bg-rose-600"
                >
                  Submit Report to Admin
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
