"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  CheckCircle2,
  Eye,
  FileText,
  LogOut,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import { sampleInternships } from "@/data/internships";

const initialApplications = [
  {
    id: "app-1",
    internshipTitle: "Frontend Developer Intern (React / Next.js)",
    organization: "NovaTech Labs",
    appliedAt: "12 Dec 2026",
    status: "Shortlisted",
  },
  {
    id: "app-2",
    internshipTitle: "UI/UX Design Intern",
    organization: "PixelCraft Studio",
    appliedAt: "10 Dec 2026",
    status: "Applied",
  },
];

export default function StudentDashboardPage() {
  const [tab, setTab] = useState("applications");
  const [savedMessage, setSavedMessage] = useState("");
  const [resumeError, setResumeError] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [profile, setProfile] = useState({
    fullName: "Aarav Sharma",
    education: "B.Tech Computer Science, 3rd Year",
    skills: "React, Next.js, JavaScript, Tailwind CSS",
    interests: "Frontend Engineering, UI/UX",
    location: "Bengaluru / Remote",
    resumeUrl: "https://github.com/aarav-sharma",
    availability: "Immediate (3-6 months)",
  });

  const handleResumeUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setResumeError("Resume file must be under 5 MB.");
      return;
    }
    setResumeError("");
    if (resumeFile?.previewUrl) {
      URL.revokeObjectURL(resumeFile.previewUrl);
    }
    const previewUrl = URL.createObjectURL(file);
    // TODO(backend): Upload file to Supabase Storage bucket 'resumes' and save public/signed URL
    setResumeFile({
      name: file.name,
      sizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      type: file.type,
      previewUrl,
      uploadedAt: "Just now",
    });
  };

  const handleRemoveResume = () => {
    if (resumeFile?.previewUrl) {
      URL.revokeObjectURL(resumeFile.previewUrl);
    }
    setResumeFile(null);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    setSavedMessage("Profile & Resume updated! (Ready to sync with Supabase)");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 text-slate-900 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              STUDENT DASHBOARD
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Welcome, {profile.fullName}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Link
              href="/internships"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
            >
              Browse Internships
            </Link>
            <Link
              href="/student/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("applications")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "applications"
                ? "bg-blue-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <FileText className="h-3.5 w-3.5" /> My Applications (
            {initialApplications.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("saved")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "saved"
                ? "bg-blue-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" /> Saved Internships (2)
          </button>
          <button
            type="button"
            onClick={() => setTab("profile")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "profile"
                ? "bg-blue-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <User className="h-3.5 w-3.5" /> Edit Profile
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          {tab === "applications" && (
            <div className="space-y-4">
              {initialApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:flex-row sm:items-center sm:p-6"
                >
                  <div>
                    <p className="text-xs font-semibold text-blue-600">
                      {app.organization}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                      {app.internshipTitle}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Applied on {app.appliedAt}
                    </p>
                  </div>
                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                      app.status === "Shortlisted"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-blue-200 bg-blue-50 text-blue-700"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {tab === "saved" && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {sampleInternships.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <p className="text-xs font-semibold text-blue-600">
                    {item.organization}
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs text-slate-600">
                    {item.location} • {item.mode} • {item.stipend}
                  </p>
                  <Link
                    href={`/internships/${item.id}`}
                    className="mt-4 inline-block text-xs font-semibold text-blue-600 hover:underline"
                  >
                    View &amp; Apply →
                  </Link>
                </div>
              ))}
            </div>
          )}

          {tab === "profile" && (
            <form
              onSubmit={handleProfileSave}
              className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) =>
                      setProfile({ ...profile, fullName: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Location
                  </label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) =>
                      setProfile({ ...profile, location: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Education
                </label>
                <input
                  type="text"
                  value={profile.education}
                  onChange={(e) =>
                    setProfile({ ...profile, education: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Skills
                </label>
                <input
                  type="text"
                  value={profile.skills}
                  onChange={(e) =>
                    setProfile({ ...profile, skills: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Interests
                  </label>
                  <input
                    type="text"
                    value={profile.interests}
                    onChange={(e) =>
                      setProfile({ ...profile, interests: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Availability
                  </label>
                  <input
                    type="text"
                    value={profile.availability}
                    onChange={(e) =>
                      setProfile({ ...profile, availability: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Resume / Portfolio URL
                </label>
                <input
                  type="url"
                  value={profile.resumeUrl}
                  onChange={(e) =>
                    setProfile({ ...profile, resumeUrl: e.target.value })
                  }
                  placeholder="https://github.com/..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {/* Resume File Upload Section */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800">
                      Upload Resume / CV (PDF, DOC, DOCX)
                    </label>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Organizations can view your resume directly when reviewing your application.
                    </p>
                  </div>
                  {resumeFile && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" /> Attached
                    </span>
                  )}
                </div>

                {resumeFile ? (
                  <div className="mt-3 flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {resumeFile.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {resumeFile.sizeLabel} • Uploaded {resumeFile.uploadedAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        <Eye className="h-3.5 w-3.5" /> Preview
                      </button>
                      <label className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                        Replace
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleResumeUpload}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={handleRemoveResume}
                        aria-label="Remove resume"
                        className="rounded-xl border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-6 text-center transition-colors hover:border-blue-500 hover:bg-blue-50/30">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Upload className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        Click to upload your Resume
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        PDF, DOC, or DOCX (Max 5 MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      className="hidden"
                    />
                  </label>
                )}

                {resumeError && (
                  <p className="mt-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700">
                    {resumeError}
                  </p>
                )}
              </div>

              {savedMessage && (
                <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
                  {savedMessage}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 sm:w-auto"
              >
                Save Profile
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Student Resume Preview Modal */}
      {previewOpen && resumeFile && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  RESUME PREVIEW
                </p>
                <h3 className="truncate text-base font-bold text-slate-900">
                  {resumeFile.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close resume preview"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {resumeFile.type === "application/pdf" ? (
                <iframe
                  src={resumeFile.previewUrl}
                  title="Student Resume PDF Preview"
                  className="h-[65vh] w-full rounded-xl border border-slate-200"
                />
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 text-center">
                  <FileText className="mx-auto h-10 w-10 text-blue-600" />
                  <p className="mt-3 text-sm font-bold text-slate-900">
                    {resumeFile.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Browser inline preview is supported for PDF files. You can still download/open this document.
                  </p>
                  <a
                    href={resumeFile.previewUrl}
                    download={resumeFile.name}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Download Resume
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
