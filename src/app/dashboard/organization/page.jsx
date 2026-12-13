"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Briefcase,
  Edit3,
  LogOut,
  PlusCircle,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

const initialPosts = [
  {
    id: "1",
    title: "Frontend Developer Intern (React / Next.js)",
    mode: "Remote",
    stipend: "₹12,000 / month",
    status: "Published",
    applicantsCount: 14,
  },
  {
    id: "2",
    title: "Backend Node.js Intern",
    mode: "Hybrid",
    stipend: "₹15,000 / month",
    status: "Pending Admin Approval",
    applicantsCount: 0,
  },
];

const initialApplicants = [
  {
    id: "st-1",
    name: "Aarav Sharma",
    role: "Frontend Developer Intern",
    skills: "React, Next.js, Tailwind",
    status: "Applied",
    email: "aarav@college.edu",
  },
  {
    id: "st-2",
    name: "Priya Verma",
    role: "Frontend Developer Intern",
    skills: "JavaScript, React, Figma",
    status: "Shortlisted",
    email: "priya.v@college.edu",
  },
];

export default function OrganizationDashboardPage() {
  const [tab, setTab] = useState("internships");
  const [orgApproved, setOrgApproved] = useState(true);
  const [posts, setPosts] = useState(initialPosts);
  const [applicants, setApplicants] = useState(initialApplicants);
  const [newTitle, setNewTitle] = useState("");
  const [newMode, setNewMode] = useState("Remote");
  const [newStipend, setNewStipend] = useState("");
  const [editingPost, setEditingPost] = useState(null);

  const handleCreate = (e) => {
    e.preventDefault();
    setPosts([
      {
        id: String(Date.now()),
        title: newTitle,
        mode: newMode,
        stipend: newStipend || "Unpaid / Certificate",
        status: "Pending Admin Approval",
        applicantsCount: 0,
      },
      ...posts,
    ]);
    setNewTitle("");
    setNewStipend("");
    setTab("internships");
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    setPosts(
      posts.map((p) => (p.id === editingPost.id ? editingPost : p))
    );
    setEditingPost(null);
  };

  const togglePostStatus = (id, nextStatus) => {
    setPosts(posts.map((p) => (p.id === id ? { ...p, status: nextStatus } : p)));
  };

  const updateApplicantStatus = (id, status) => {
    setApplicants(
      applicants.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  return (
    <div className="min-h-screen bg-[#050811] py-10 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                  ORGANIZATION DASHBOARD
                </p>
                {orgApproved ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    <ShieldCheck className="h-3 w-3" /> Verified &amp; Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    <AlertCircle className="h-3 w-3" /> Pending Admin Approval
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setOrgApproved(!orgApproved)}
                  className="text-[11px] text-slate-500 underline hover:text-slate-300"
                >
                  (Preview {orgApproved ? "Pending" : "Active"} state)
                </button>
              </div>
              <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                NovaTech Labs
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={!orgApproved}
                onClick={() => setTab("create")}
                className="btn-gradient-brand inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white disabled:opacity-40"
              >
                <PlusCircle className="h-3.5 w-3.5" /> Post Internship
              </button>
              <Link
                href="/organization/login"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" /> Logout
              </Link>
            </div>
          </div>

          {!orgApproved && (
            <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-200">
              Your organization is currently under review by the SHADENZA Admin
              team. You can post internships and shortlist applicants as soon as
              your account is approved.
            </div>
          )}

          {/* Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("internships")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${tab === "internships"
                  ? "bg-sky-500 text-white"
                  : "border border-white/10 bg-[#0f172a] text-slate-300"
                }`}
            >
              <Briefcase className="h-3.5 w-3.5" /> My Internships ({posts.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("applicants")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${tab === "applicants"
                  ? "bg-sky-500 text-white"
                  : "border border-white/10 bg-[#0f172a] text-slate-300"
                }`}
            >
              <Users className="h-3.5 w-3.5" /> Applicants ({applicants.length})
            </button>
          </div>

          <div className="mt-8">
            {tab === "internships" && (
              <div className="space-y-4">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
                        {post.status}
                      </span>
                      <h2 className="mt-2 text-lg font-bold text-white">
                        {post.title}
                      </h2>
                      <p className="mt-1 text-xs text-slate-400">
                        {post.mode} • {post.stipend} • {post.applicantsCount}{" "}
                        Applicants
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingPost({ ...post })}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/5"
                      >
                        <Edit3 className="h-3 w-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePostStatus(post.id, "Paused")}
                        className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5"
                      >
                        Pause
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePostStatus(post.id, "Closed")}
                        className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "applicants" && (
              <div className="space-y-4">
                {applicants.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h2 className="text-lg font-bold text-white">{app.name}</h2>
                      <p className="text-xs text-sky-400">{app.role}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        Skills: {app.skills}
                      </p>
                      {app.status === "Shortlisted" && (
                        <p className="mt-2 text-xs text-emerald-300">
                          Controlled Contact Unlocked: {app.email}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                        {app.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateApplicantStatus(app.id, "Shortlisted")}
                        className="rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30"
                      >
                        Shortlist
                      </button>
                      <button
                        type="button"
                        onClick={() => updateApplicantStatus(app.id, "Rejected")}
                        className="rounded-lg bg-rose-500/20 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/30"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "create" && (
              <form
                onSubmit={handleCreate}
                className="max-w-xl space-y-4 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 sm:p-8"
              >
                <h2 className="text-xl font-bold text-white">
                  Create New Internship
                </h2>
                <p className="text-xs text-slate-400">
                  New internships require Admin approval before appearing
                  publicly.
                </p>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Internship Title *
                  </label>
                  <input
                    required
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Full Stack Intern"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Work Mode
                    </label>
                    <select
                      value={newMode}
                      onChange={(e) => setNewMode(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                    >
                      <option>Remote</option>
                      <option>Hybrid</option>
                      <option>On-site</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Stipend
                    </label>
                    <input
                      type="text"
                      value={newStipend}
                      onChange={(e) => setNewStipend(e.target.value)}
                      placeholder="e.g. ₹12,000 / month"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn-gradient-brand rounded-full px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Submit for Admin Approval
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Edit Internship Modal */}
        {editingPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0f172a] p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Edit Internship</h3>
                <button
                  type="button"
                  onClick={() => setEditingPost(null)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form onSubmit={handleSaveEdit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Title
                  </label>
                  <input
                    required
                    type="text"
                    value={editingPost.title}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, title: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Mode
                    </label>
                    <select
                      value={editingPost.mode}
                      onChange={(e) =>
                        setEditingPost({ ...editingPost, mode: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                    >
                      <option>Remote</option>
                      <option>Hybrid</option>
                      <option>On-site</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Stipend
                    </label>
                    <input
                      type="text"
                      value={editingPost.stipend}
                      onChange={(e) =>
                        setEditingPost({ ...editingPost, stipend: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn-gradient-brand w-full rounded-full py-2.5 text-sm font-semibold text-white"
                >
                  Save Changes
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
      );
}
