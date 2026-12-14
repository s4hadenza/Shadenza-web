"use client";

import { useState } from "react";
import { CheckCircle2, FileText, Flag, Trash2, Upload, X } from "lucide-react";

export default function InternshipActions({
  internshipTitle,
  organization,
  screeningQuestion,
}) {
  const [modal, setModal] = useState(null); // "apply" | "report" | null
  const [applied, setApplied] = useState(false);
  const [reported, setReported] = useState(false);
  const [resumeUrl, setResumeUrl] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [applyError, setApplyError] = useState("");

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setApplyError("Resume file must be under 5 MB.");
      return;
    }
    setApplyError("");
    // TODO(backend): Upload applicant resume file to Supabase Storage on submit
    setResumeFile({
      name: file.name,
      sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
    });
  };

  const handleApply = (e) => {
    e.preventDefault();
    if (!resumeFile && !resumeUrl.trim()) {
      setApplyError("Please upload your Resume (PDF/DOC) or provide a Portfolio/Resume link.");
      return;
    }
    setApplyError("");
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
      <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
        <button
          type="button"
          onClick={() => setModal("report")}
          disabled={reported}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-60 sm:flex-none"
        >
          <Flag className="h-3.5 w-3.5" />
          {reported ? "Reported" : "Report"}
        </button>

        {applied ? (
          <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-700 sm:flex-none">
            <CheckCircle2 className="h-4 w-4" /> Application Submitted
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setModal("apply")}
            className="flex-1 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 sm:flex-none"
          >
            Apply Now
          </button>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {modal === "apply"
                  ? `Apply to ${organization}`
                  : "Report Internship"}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modal === "apply" ? (
              <form onSubmit={handleApply} className="mt-4 space-y-4">
                <p className="text-xs text-slate-600">
                  Role: <span className="font-semibold text-slate-900">{internshipTitle}</span>
                </p>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Upload Resume (PDF, DOC, DOCX)
                  </label>
                  {resumeFile ? (
                    <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
                      <div className="flex min-w-0 items-center gap-2">
                        <FileText className="h-4 w-4 shrink-0 text-emerald-700" />
                        <span className="truncate text-xs font-semibold text-emerald-900">
                          {resumeFile.name} ({resumeFile.sizeLabel})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setResumeFile(null)}
                        aria-label="Remove uploaded resume"
                        className="rounded-lg p-1 text-rose-600 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <label className="mt-1.5 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-4 py-3 text-xs text-slate-600 transition-colors hover:border-blue-500 hover:bg-blue-50/40">
                      <span>Upload PDF / DOC / DOCX (Max 5 MB)</span>
                      <Upload className="h-4 w-4 shrink-0 text-blue-600" />
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResumeChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Portfolio / Resume Link{" "}
                    <span className="text-slate-400">(Optional if PDF uploaded)</span>
                  </label>
                  <input
                    type="url"
                    value={resumeUrl}
                    onChange={(e) => setResumeUrl(e.target.value)}
                    placeholder="https://drive.google.com/... or GitHub URL"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    {screeningQuestion || "Why are you a good fit?"} *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Write your response clearly..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                {applyError && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {applyError}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                  Submit Application
                </button>
              </form>
            ) : (
              <form onSubmit={handleReport} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Reason for reporting *
                  </label>
                  <select className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none">
                    <option>Misleading or fake listing</option>
                    <option>Asking for money / registration fee</option>
                    <option>Inappropriate content</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Additional details
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share any details for our Admin team..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-rose-600 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700"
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
