"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2, FileText, LogOut, User } from "lucide-react";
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
  const [profile, setProfile] = useState({
    fullName: "Aarav Sharma",
    education: "B.Tech Computer Science, 3rd Year",
    skills: "React, Next.js, JavaScript, Tailwind CSS",
    interests: "Frontend Engineering, UI/UX",
    location: "Bengaluru / Remote",
    resumeUrl: "https://github.com/aarav-sharma",
    availability: "Immediate (3-6 months)",
  });

  const handleProfileSave = (e) => {
    e.preventDefault();
    setSavedMessage("Profile updated! (Ready to sync with Supabase)");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050811] py-10 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              STUDENT DASHBOARD
            </p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Welcome, {profile.fullName}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/internships"
              className="rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-5 py-2 text-xs font-semibold text-white hover:brightness-110"
            >
              Browse Internships
            </Link>
            <Link
              href="/student/login"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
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
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "applications"
                ? "bg-sky-500 text-white"
                : "border border-white/10 bg-[#0f172a] text-slate-300 hover:text-white"
            }`}
          >
            <FileText className="h-3.5 w-3.5" /> My Applications (
            {initialApplications.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("saved")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "saved"
                ? "bg-sky-500 text-white"
                : "border border-white/10 bg-[#0f172a] text-slate-300 hover:text-white"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" /> Saved Internships (2)
          </button>
          <button
            type="button"
            onClick={() => setTab("profile")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "profile"
                ? "bg-sky-500 text-white"
                : "border border-white/10 bg-[#0f172a] text-slate-300 hover:text-white"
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
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-medium text-sky-400">
                      {app.organization}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-white">
                      {app.internshipTitle}
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Applied on {app.appliedAt}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      app.status === "Shortlisted"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-sky-500/15 text-sky-300"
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
                  className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6"
                >
                  <p className="text-xs font-medium text-sky-400">
                    {item.organization}
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs text-slate-400">
                    {item.location} • {item.mode} • {item.stipend}
                  </p>
                  <Link
                    href={`/internships/${item.id}`}
                    className="mt-4 inline-block text-xs font-semibold text-sky-400 hover:underline"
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
              className="max-w-2xl space-y-4 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) =>
                      setProfile({ ...profile, fullName: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Location
                  </label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) =>
                      setProfile({ ...profile, location: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Education
                </label>
                <input
                  type="text"
                  value={profile.education}
                  onChange={(e) =>
                    setProfile({ ...profile, education: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Skills
                </label>
                <input
                  type="text"
                  value={profile.skills}
                  onChange={(e) =>
                    setProfile({ ...profile, skills: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Interests
                  </label>
                  <input
                    type="text"
                    value={profile.interests}
                    onChange={(e) =>
                      setProfile({ ...profile, interests: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Availability
                  </label>
                  <input
                    type="text"
                    value={profile.availability}
                    onChange={(e) =>
                      setProfile({ ...profile, availability: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Resume / Portfolio URL
                </label>
                <input
                  type="url"
                  value={profile.resumeUrl}
                  onChange={(e) =>
                    setProfile({ ...profile, resumeUrl: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>

              {savedMessage && (
                <p className="rounded-lg bg-emerald-500/15 px-3 py-2 text-xs text-emerald-300">
                  {savedMessage}
                </p>
              )}

              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110"
              >
                Save Profile
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
