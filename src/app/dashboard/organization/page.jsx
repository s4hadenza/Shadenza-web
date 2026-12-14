"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  LogOut,
  MapPin,
  Plus,
  PlusCircle,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

const CATEGORIES = [
  "Engineering",
  "Design",
  "Marketing",
  "Data & AI",
  "Product",
  "Operations",
  "Content",
  "Finance",
];

const WORK_MODES = ["Remote", "Hybrid", "On-site"];
const DURATIONS = ["1 Month", "2 Months", "3 Months", "6 Months"];
const COMMITMENTS = ["Full-time", "Part-time"];
const STIPEND_TYPES = ["Paid (Fixed)", "Performance-based", "Unpaid"];
const START_DATES = ["Immediate", "Within 15 days", "Flexible"];

const PERK_OPTIONS = [
  "Certificate of Completion",
  "Letter of Recommendation",
  "Flexible Work Hours",
  "Pre-Placement Offer (PPO)",
];

const SUGGESTED_SKILLS = [
  "React",
  "Next.js",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Python",
  "SQL",
  "Figma",
  "UI/UX",
  "SEO",
  "Content Writing",
  "Power BI",
  "Excel",
];

const EMPTY_FORM = {
  title: "",
  category: "Engineering",
  mode: "Remote",
  location: "India (Remote)",
  openings: "1",
  duration: "3 Months",
  commitment: "Full-time",
  startDate: "Immediate",
  deadline: "",
  stipendType: "Paid (Fixed)",
  stipend: "",
  perks: ["Certificate of Completion"],
  skills: [],
  eligibility: "",
  description: "",
  responsibilitiesText: "",
  screeningQuestion: "",
};

const initialPosts = [
  {
    id: "1",
    title: "Frontend Developer Intern (React / Next.js)",
    category: "Engineering",
    mode: "Remote",
    location: "India (Remote)",
    openings: 2,
    commitment: "Full-time",
    startDate: "Immediate",
    deadline: "30 Dec 2026",
    stipendType: "Paid (Fixed)",
    stipend: "₹12,000 / month",
    duration: "3 Months",
    perks: [
      "Certificate of Completion",
      "Letter of Recommendation",
      "Flexible Work Hours",
      "Pre-Placement Offer (PPO)",
    ],
    skills: ["React", "Next.js", "Tailwind CSS", "JavaScript"],
    eligibility: "Open to B.Tech / BCA / MCA students & 2025–2027 graduates",
    screeningQuestion:
      "Share a link to a React or Next.js project you built and explain your role.",
    description:
      "Work directly with our product engineering team to build responsive web interfaces, improve performance, and ship real user-facing features.",
    responsibilities: [
      "Build reusable UI components in React and Next.js",
      "Collaborate with designers to implement responsive layouts",
      "Write clean, maintainable JavaScript code",
    ],
    status: "Published",
    applicantsCount: 14,
  },
  {
    id: "2",
    title: "Backend Node.js Intern",
    category: "Engineering",
    mode: "Hybrid",
    location: "Bengaluru, India",
    openings: 1,
    commitment: "Full-time",
    startDate: "Within 15 days",
    deadline: "05 Jan 2027",
    stipendType: "Paid (Fixed)",
    stipend: "₹15,000 / month",
    duration: "3 Months",
    perks: ["Certificate of Completion", "Pre-Placement Offer (PPO)"],
    skills: ["Node.js", "PostgreSQL", "REST APIs"],
    eligibility: "Strong fundamentals in Node.js & SQL databases",
    screeningQuestion: "Share a backend API project or GitHub repository link.",
    description:
      "Help build and scale REST APIs, database queries, and authentication flows for our core SaaS platform.",
    responsibilities: [
      "Design and implement clean REST endpoints in Node.js",
      "Optimize SQL queries and schema migrations",
      "Write unit tests and API documentation",
    ],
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
    education: "B.Tech Computer Science, 3rd Year",
    location: "Bengaluru / Remote",
    appliedAt: "12 Dec 2026",
    resumeFileName: "Aarav_Sharma_Resume.pdf",
    resumeUrl: "https://github.com/aarav-sharma",
    coverNote:
      "Built 3 production React & Next.js web apps including a student event portal with Tailwind CSS and REST APIs.",
    highlights: [
      "Built responsive UI components in React 19 and Next.js",
      "Campus Hackathon Finalist — Frontend Lead (2026)",
      "Open-source contributor to Tailwind UI templates",
    ],
  },
  {
    id: "st-2",
    name: "Priya Verma",
    role: "Frontend Developer Intern",
    skills: "JavaScript, React, Figma",
    status: "Shortlisted",
    email: "priya.v@college.edu",
    education: "BCA (Hons), Final Year",
    location: "Pune, India",
    appliedAt: "10 Dec 2026",
    resumeFileName: "Priya_Verma_CV.pdf",
    resumeUrl: "https://dribbble.com/priya-verma",
    coverNote:
      "Strong mix of UI/UX prototyping in Figma and implementing clean, accessible React components.",
    highlights: [
      "Designed & coded 15+ mobile-first landing pages",
      "2-month freelance web design project for local startup",
      "Proficient in Figma Design Systems & JavaScript ES6+",
    ],
  },
];

export default function OrganizationDashboardPage() {
  const [tab, setTab] = useState("internships");
  const [orgApproved, setOrgApproved] = useState(true);
  const [posts, setPosts] = useState(initialPosts);
  const [applicants, setApplicants] = useState(initialApplicants);
  const [form, setForm] = useState(EMPTY_FORM);
  const [skillInput, setSkillInput] = useState("");
  const [formError, setFormError] = useState("");
  const [submitBanner, setSubmitBanner] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [editSkillInput, setEditSkillInput] = useState("");
  const [previewPost, setPreviewPost] = useState(null);
  const [viewingApplicant, setViewingApplicant] = useState(null);

  const updateForm = (patch) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const handleModeChange = (nextMode) => {
    updateForm({
      mode: nextMode,
      location:
        nextMode === "Remote"
          ? "India (Remote)"
          : form.location === "India (Remote)"
          ? ""
          : form.location,
    });
  };

  const toggleFormPerk = (perk) => {
    const exists = form.perks.includes(perk);
    updateForm({
      perks: exists
        ? form.perks.filter((p) => p !== perk)
        : [...form.perks, perk],
    });
  };

  const addFormSkill = (raw) => {
    const clean = raw.trim();
    if (!clean) return;
    if (form.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) return;
    updateForm({ skills: [...form.skills, clean] });
  };

  const removeFormSkill = (skill) => {
    updateForm({
      skills: form.skills.filter((s) => s.toLowerCase() !== skill.toLowerCase()),
    });
  };

  const parseLines = (text) =>
    text
      .split("\n")
      .map((line) => line.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);

  const buildPostPayload = () => {
    const isUnpaid = form.stipendType === "Unpaid";
    return {
      title: form.title.trim(),
      category: form.category,
      mode: form.mode,
      location: form.location.trim() || (form.mode === "Remote" ? "India (Remote)" : "India"),
      openings: Math.max(1, Number(form.openings) || 1),
      commitment: form.commitment,
      startDate: form.startDate,
      deadline: form.deadline ? form.deadline : "Open until filled",
      stipendType: form.stipendType,
      stipend: isUnpaid
        ? "Unpaid / Certificate"
        : form.stipend.trim() || "Competitive Stipend",
      duration: form.duration,
      perks: form.perks,
      skills: form.skills,
      eligibility: form.eligibility.trim(),
      description: form.description.trim(),
      responsibilities: parseLines(form.responsibilitiesText),
      screeningQuestion: form.screeningQuestion.trim(),
    };
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (form.skills.length === 0) {
      setFormError("Please add at least 1 required skill.");
      return;
    }
    const responsibilities = parseLines(form.responsibilitiesText);
    if (responsibilities.length === 0) {
      setFormError("Please enter at least 1 key responsibility.");
      return;
    }
    setFormError("");
    const payload = buildPostPayload();
    // TODO(backend): POST /api/internships with payload (saved with status = "Pending Admin Approval")
    setPosts([
      {
        id: String(Date.now()),
        ...payload,
        status: "Pending Admin Approval",
        applicantsCount: 0,
      },
      ...posts,
    ]);
    setForm(EMPTY_FORM);
    setSkillInput("");
    setTab("internships");
    setSubmitBanner(
      `"${payload.title}" submitted for Admin approval! It stays here in My Internships and will go live for students once approved.`
    );
    setTimeout(() => setSubmitBanner(""), 6000);
  };

  const openEditModal = (post) => {
    setEditSkillInput("");
    setEditingPost({
      ...post,
      openings: String(post.openings ?? 1),
      perks: post.perks ?? [],
      skills: post.skills ?? [],
      responsibilitiesText: (post.responsibilities ?? []).join("\n"),
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const updated = {
      ...editingPost,
      openings: Math.max(1, Number(editingPost.openings) || 1),
      stipend:
        editingPost.stipendType === "Unpaid"
          ? "Unpaid / Certificate"
          : editingPost.stipend,
      responsibilities: parseLines(editingPost.responsibilitiesText || ""),
    };
    delete updated.responsibilitiesText;
    // TODO(backend): PATCH /api/internships/:id with updated
    setPosts(posts.map((p) => (p.id === updated.id ? updated : p)));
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
    <div className="min-h-screen bg-[#F8FAFC] py-8 text-slate-900 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                ORGANIZATION DASHBOARD
              </p>
              {orgApproved ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <ShieldCheck className="h-3 w-3" /> Verified &amp; Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                  <AlertCircle className="h-3 w-3" /> Pending Admin Approval
                </span>
              )}
              <button
                type="button"
                onClick={() => setOrgApproved(!orgApproved)}
                className="text-[11px] text-slate-500 underline hover:text-slate-700"
              >
                (Preview {orgApproved ? "Pending" : "Active"} state)
              </button>
            </div>
            <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              NovaTech Labs
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              disabled={!orgApproved}
              onClick={() => setTab("create")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:opacity-40"
            >
              <PlusCircle className="h-3.5 w-3.5" /> Post Internship
            </button>
            <Link
              href="/organization/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </Link>
          </div>
        </div>

        {!orgApproved && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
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
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "internships"
                ? "bg-blue-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" /> My Internships ({posts.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("applicants")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "applicants"
                ? "bg-blue-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Users className="h-3.5 w-3.5" /> Applicants ({applicants.length})
          </button>
        </div>

        <div className="mt-8">
          {tab === "internships" && (
            <div className="space-y-4">
              {submitBanner && (
                <div className="flex items-start justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium text-emerald-800">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{submitBanner}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitBanner("")}
                    className="text-emerald-700 hover:text-emerald-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          post.status === "Published"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : post.status === "Closed"
                            ? "border-rose-200 bg-rose-50 text-rose-700"
                            : "border-blue-200 bg-blue-50 text-blue-700"
                        }`}
                      >
                        {post.status}
                      </span>
                      {post.category && (
                        <span className="rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                          {post.category}
                        </span>
                      )}
                      {post.openings && (
                        <span className="text-[11px] font-medium text-slate-500">
                          {post.openings} {post.openings === 1 ? "Opening" : "Openings"}
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-bold text-slate-900">
                      {post.title}
                    </h2>

                    <div className="flex flex-wrap gap-2 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-blue-600" />
                        {post.location || post.mode}
                      </span>
                      <span>•</span>
                      <span>{post.mode}</span>
                      {post.duration && (
                        <>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-blue-600" />
                            {post.duration}
                          </span>
                        </>
                      )}
                      <span>•</span>
                      <span className="font-semibold text-slate-900">{post.stipend}</span>
                      <span>•</span>
                      <span>{post.applicantsCount} Applicants</span>
                    </div>

                    {post.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {post.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-slate-700"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewPost(post)}
                      className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <Eye className="h-3.5 w-3.5" /> Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(post)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePostStatus(post.id, "Paused")}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Pause
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePostStatus(post.id, "Closed")}
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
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
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:flex-row sm:items-center sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold text-slate-900">{app.name}</h2>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          app.status === "Shortlisted"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : app.status === "Rejected"
                            ? "border-rose-200 bg-rose-50 text-rose-700"
                            : "border-slate-200 bg-slate-100 text-slate-700"
                        }`}
                      >
                        {app.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-blue-600">{app.role}</p>
                    <p className="mt-1 text-xs text-slate-600">
                      Skills: {app.skills}
                    </p>
                    {app.resumeFileName && (
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                        <FileText className="h-3.5 w-3.5 text-blue-600" />
                        Resume: {app.resumeFileName}
                      </p>
                    )}
                    {app.status === "Shortlisted" && (
                      <p className="mt-2 block w-fit rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                        Controlled Contact Unlocked: {app.email}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewingApplicant(app)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      <FileText className="h-3.5 w-3.5" /> View Resume
                    </button>
                    <button
                      type="button"
                      onClick={() => updateApplicantStatus(app.id, "Shortlisted")}
                      className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                    >
                      Shortlist
                    </button>
                    <button
                      type="button"
                      onClick={() => updateApplicantStatus(app.id, "Rejected")}
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "create" && (
            <form onSubmit={handleCreate} className="max-w-3xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Post New Internship
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Fill in complete role details so students see everything clearly. New posts require Admin approval before going live publicly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTab("internships")}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  ← Back to My Internships
                </button>
              </div>

              {/* Section 1: Basic Role Details */}
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
                <h3 className="text-sm font-bold text-slate-900">
                  1. Basic Role Information
                </h3>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Internship Title *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.title}
                    onChange={(e) => updateForm({ title: e.target.value })}
                    placeholder="e.g. Frontend Developer Intern (React / Next.js)"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Category / Department *
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => updateForm({ category: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Work Mode *
                    </label>
                    <select
                      value={form.mode}
                      onChange={(e) => handleModeChange(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      {WORK_MODES.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Location / City *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.location}
                      onChange={(e) => updateForm({ location: e.target.value })}
                      placeholder={
                        form.mode === "Remote"
                          ? "India (Remote)"
                          : "e.g. Bengaluru, India"
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Number of Openings *
                    </label>
                    <input
                      required
                      type="number"
                      min={1}
                      max={100}
                      value={form.openings}
                      onChange={(e) => updateForm({ openings: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Duration & Timelines */}
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
                <h3 className="text-sm font-bold text-slate-900">
                  2. Duration &amp; Timeline
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Duration *
                    </label>
                    <select
                      value={form.duration}
                      onChange={(e) => updateForm({ duration: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      {DURATIONS.map((d) => (
                        <option key={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Commitment
                    </label>
                    <select
                      value={form.commitment}
                      onChange={(e) => updateForm({ commitment: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      {COMMITMENTS.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Start Date
                    </label>
                    <select
                      value={form.startDate}
                      onChange={(e) => updateForm({ startDate: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      {START_DATES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Apply By (Deadline)
                    </label>
                    <input
                      type="date"
                      value={form.deadline}
                      onChange={(e) => updateForm({ deadline: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Stipend & Perks */}
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
                <h3 className="text-sm font-bold text-slate-900">
                  3. Stipend &amp; Perks
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Stipend Type *
                    </label>
                    <select
                      value={form.stipendType}
                      onChange={(e) => updateForm({ stipendType: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      {STIPEND_TYPES.map((st) => (
                        <option key={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Stipend Amount {form.stipendType !== "Unpaid" ? "*" : ""}
                    </label>
                    <input
                      required={form.stipendType !== "Unpaid"}
                      disabled={form.stipendType === "Unpaid"}
                      type="text"
                      value={
                        form.stipendType === "Unpaid"
                          ? "Unpaid / Certificate"
                          : form.stipend
                      }
                      onChange={(e) => updateForm({ stipend: e.target.value })}
                      placeholder="e.g. ₹12,000 / month"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Perks &amp; Benefits
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PERK_OPTIONS.map((perk) => {
                      const active = form.perks.includes(perk);
                      return (
                        <button
                          key={perk}
                          type="button"
                          onClick={() => toggleFormPerk(perk)}
                          className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? "border-emerald-300 bg-emerald-50 text-emerald-700 font-semibold"
                              : "border-slate-200 bg-[#F8FAFC] text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {perk}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Section 4: Description, Responsibilities & Skills */}
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
                <h3 className="text-sm font-bold text-slate-900">
                  4. Role Description, Responsibilities &amp; Skills
                </h3>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    About the Role / Overview *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.description}
                    onChange={(e) => updateForm({ description: e.target.value })}
                    placeholder="Describe what the intern will learn, build, and which team they will work with..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Day-to-day Responsibilities *{" "}
                    <span className="font-normal text-slate-500">(One point per line)</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.responsibilitiesText}
                    onChange={(e) =>
                      updateForm({ responsibilitiesText: e.target.value })
                    }
                    placeholder={
                      "Build reusable React & Next.js UI components\nCollaborate with designers on responsive layouts\nWrite clean, testable code and participate in reviews"
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Required Skills *{" "}
                    <span className="font-normal text-slate-500">
                      (Pick below or type custom skills)
                    </span>
                  </label>

                  {/* Custom skill input */}
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          skillInput.split(",").forEach((s) => addFormSkill(s));
                          setSkillInput("");
                        }
                      }}
                      placeholder="Type skill (e.g. React, Python, Figma) & press Enter..."
                      className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        skillInput.split(",").forEach((s) => addFormSkill(s));
                        setSkillInput("");
                      }}
                      disabled={!skillInput.trim()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>

                  {/* Selected skill chips */}
                  {form.skills.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {form.skills.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => removeFormSkill(s)}
                          className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <span>{s}</span>
                          <X className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Quick suggested skill pills */}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {SUGGESTED_SKILLS.filter(
                      (sk) =>
                        !form.skills.some(
                          (sel) => sel.toLowerCase() === sk.toLowerCase()
                        )
                    ).map((sk) => (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => addFormSkill(sk)}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                      >
                        + {sk}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Eligibility / Who Can Apply{" "}
                    <span className="font-normal text-slate-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={form.eligibility}
                    onChange={(e) => updateForm({ eligibility: e.target.value })}
                    placeholder="e.g. Open to B.Tech / BCA students available for 3 months"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 5: Screening Question */}
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
                <h3 className="text-sm font-bold text-slate-900">
                  5. Screening Question for Applicants{" "}
                  <span className="text-xs font-normal text-slate-500">(Optional)</span>
                </h3>
                <input
                  type="text"
                  value={form.screeningQuestion}
                  onChange={(e) =>
                    updateForm({ screeningQuestion: e.target.value })
                  }
                  placeholder="e.g. Share a link to a project or GitHub repo relevant to this role."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {formError && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {formError}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    setPreviewPost({
                      ...buildPostPayload(),
                      title: form.title.trim() || "Untitled Internship",
                      status: "Draft Preview",
                    })
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:w-auto"
                >
                  <Eye className="h-4 w-4 text-blue-600" />
                  Preview Student View
                </button>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 sm:w-auto"
                >
                  Submit for Admin Approval
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Edit Internship Modal */}
      {editingPost && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
              <h3 className="text-lg font-bold text-slate-900">Edit Internship</h3>
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form
              onSubmit={handleSaveEdit}
              className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6"
            >
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Title *
                </label>
                <input
                  required
                  type="text"
                  value={editingPost.title}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, title: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Category
                  </label>
                  <select
                    value={editingPost.category || "Engineering"}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, category: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Mode
                  </label>
                  <select
                    value={editingPost.mode}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, mode: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {WORK_MODES.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Duration
                  </label>
                  <select
                    value={editingPost.duration || "3 Months"}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, duration: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {DURATIONS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editingPost.location || ""}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, location: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Openings
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={editingPost.openings}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, openings: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Stipend
                  </label>
                  <input
                    type="text"
                    value={editingPost.stipend}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, stipend: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  About the Role
                </label>
                <textarea
                  rows={3}
                  value={editingPost.description || ""}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, description: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Key Responsibilities (one per line)
                </label>
                <textarea
                  rows={3}
                  value={editingPost.responsibilitiesText || ""}
                  onChange={(e) =>
                    setEditingPost({
                      ...editingPost,
                      responsibilitiesText: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Skills
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    type="text"
                    value={editSkillInput}
                    onChange={(e) => setEditSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const clean = editSkillInput.trim();
                        if (
                          clean &&
                          !editingPost.skills.some(
                            (s) => s.toLowerCase() === clean.toLowerCase()
                          )
                        ) {
                          setEditingPost({
                            ...editingPost,
                            skills: [...editingPost.skills, clean],
                          });
                        }
                        setEditSkillInput("");
                      }
                    }}
                    placeholder="Add skill & press Enter..."
                    className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                {editingPost.skills?.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {editingPost.skills.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() =>
                          setEditingPost({
                            ...editingPost,
                            skills: editingPost.skills.filter((sk) => sk !== s),
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700"
                      >
                        <span>{s}</span>
                        <X className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Internship Student-View Preview Modal */}
      {previewPost && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  STUDENT VIEW PREVIEW • {previewPost.status}
                </p>
                <h3 className="mt-0.5 text-lg font-extrabold text-slate-900">
                  {previewPost.title}
                </h3>
                <p className="text-xs font-medium text-slate-600">
                  NovaTech Labs • {previewPost.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPost(null)}
                aria-label="Close preview"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-blue-600" />
                  {previewPost.location}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-slate-700">
                  <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                  {previewPost.mode} • {previewPost.commitment}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-blue-600" />
                  {previewPost.duration}
                </span>
                <span className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-semibold text-blue-700">
                  {previewPost.stipend}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-xs">
                <div>
                  <p className="text-[11px] text-slate-500">Start Date</p>
                  <p className="font-semibold text-slate-900">
                    {previewPost.startDate || "Immediate"}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Openings</p>
                  <p className="font-semibold text-slate-900">
                    {previewPost.openings || 1} positions
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Apply By</p>
                  <p className="font-semibold text-slate-900">
                    {previewPost.deadline || "Open"}
                  </p>
                </div>
              </div>

              {previewPost.description && (
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    About the Role
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {previewPost.description}
                  </p>
                </div>
              )}

              {previewPost.responsibilities?.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Key Responsibilities
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                    {previewPost.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {previewPost.skills?.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Required Skills
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {previewPost.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {previewPost.perks?.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Perks &amp; Benefits
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {previewPost.perks.map((perk) => (
                      <span
                        key={perk}
                        className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
                      >
                        {perk}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {previewPost.eligibility && (
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Who Can Apply
                  </h4>
                  <p className="mt-1 text-xs text-slate-600">
                    {previewPost.eligibility}
                  </p>
                </div>
              )}

              {previewPost.screeningQuestion && (
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Applicant Screening Question
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-800">
                    {previewPost.screeningQuestion}
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end border-t border-slate-200 px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => setPreviewPost(null)}
                className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Applicant Resume Preview Modal */}
      {viewingApplicant && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  APPLICANT RESUME
                </p>
                <h3 className="mt-0.5 text-lg font-extrabold text-slate-900">
                  {viewingApplicant.name}
                </h3>
                <p className="text-xs font-medium text-slate-600">
                  Applied for {viewingApplicant.role} • {viewingApplicant.appliedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingApplicant(null)}
                aria-label="Close resume modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
              {/* Attached Resume File Card */}
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/50 p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {viewingApplicant.resumeFileName || "Student_Resume.pdf"}
                    </p>
                    <p className="text-xs text-slate-600">
                      Attached Resume Document
                    </p>
                  </div>
                </div>
                {viewingApplicant.resumeUrl && (
                  <a
                    href={viewingApplicant.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    <span>Portfolio / Link</span>
                    <ExternalLink className="h-3.5 w-3.5 text-blue-600" />
                  </a>
                )}
              </div>

              {/* Structured Resume Sheet (TODO(backend): Also render signed PDF iframe when Supabase Storage URL is connected) */}
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <GraduationCap className="h-4 w-4 text-blue-600" />
                    <span>{viewingApplicant.education}</span>
                  </div>
                  <span className="text-xs text-slate-500">
                    {viewingApplicant.location}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Candidate Note
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {viewingApplicant.coverNote}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Skills
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {viewingApplicant.skills.split(",").map((skill) => (
                      <span
                        key={skill.trim()}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {viewingApplicant.highlights?.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Projects &amp; Experience Highlights
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {viewingApplicant.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:px-6 sm:rounded-b-2xl">
              <button
                type="button"
                onClick={() => setViewingApplicant(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    updateApplicantStatus(viewingApplicant.id, "Rejected");
                    setViewingApplicant(null);
                  }}
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateApplicantStatus(viewingApplicant.id, "Shortlisted");
                    setViewingApplicant(null);
                  }}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Shortlist Applicant
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
