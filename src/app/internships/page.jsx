"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  AUTH_CHANGE_EVENT,
  getCachedSession,
  internshipApi,
  normalizeInternship,
} from "@/lib/api";
import SearchableFilter from "@/components/SearchableFilter";
import InternshipActions from "@/components/InternshipActions";

const categories = ["All", "Engineering", "Design", "Marketing", "Data & AI"];
const modes = ["All", "Remote", "Hybrid", "On-site"];
const compensations = ["All", "Paid Stipend", "Unpaid"];
const durations = ["All", "1 - 3 Months", "3 - 6 Months", "6+ Months"];

const curatedSkills = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "HTML/CSS",
  "Node.js",
  "Express",
  "Python",
  "Django",
  "FastAPI",
  "Java",
  "Spring Boot",
  "C++",
  "SQL",
  "PostgreSQL",
  "MongoDB",
  "Flutter",
  "React Native",
  "Git",
  "Docker",
  "AWS",
  "Figma",
  "UI/UX",
  "Wireframing",
  "Prototyping",
  "Design Systems",
  "Canva",
  "Adobe Photoshop",
  "SEO",
  "Content Writing",
  "Social Media",
  "Digital Marketing",
  "Analytics",
  "Data Analysis",
  "Excel",
  "Power BI",
  "Tableau",
  "Machine Learning",
  "Pandas",
  "Product Management",
  "Communication",
];

function parseDurationMonths(durationStr = "") {
  const match = durationStr.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

export default function InternshipsPage() {
  const [internships, setInternships] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saveNotice, setSaveNotice] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [mode, setMode] = useState("All");
  const [location, setLocation] = useState("All");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [customSkillInput, setCustomSkillInput] = useState("");
  const [compensation, setCompensation] = useState("All");
  const [duration, setDuration] = useState("All");
  const [savedIds, setSavedIds] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadInternships() {
      setLoadingList(true);
      setLoadError("");
      try {
        const res = await internshipApi.listPublic({ limit: 50 });
        const rawItems = Array.isArray(res?.data?.internships)
          ? res.data.internships
          : [];
        const live = rawItems.map(normalizeInternship).filter(Boolean);
        if (!cancelled) {
          setInternships(live);
          setSelectedId(live[0]?.id ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          setInternships([]);
          setSelectedId(null);
          setLoadError(err?.message || "Unable to load live internships right now.");
        }
      } finally {
        if (!cancelled) setLoadingList(false);
      }
    }

    async function loadSaved() {
      const session = getCachedSession();
      if (session?.user?.role !== "student") {
        setSavedIds([]);
        return;
      }
      try {
        const res = await internshipApi.listSaved({ limit: 50 });
        const rawSaved = Array.isArray(res?.data?.internships)
          ? res.data.internships
          : Array.isArray(res?.data?.savedInternships)
          ? res.data.savedInternships
          : [];
        const ids = rawSaved
          .map((entry) =>
            String(
              entry?.internship?.id ||
                entry?.internship?._id ||
                entry?.id ||
                entry?._id ||
                ""
            )
          )
          .filter(Boolean);
        if (!cancelled) setSavedIds(ids);
      } catch {
        // Ignore if session expired
      }
    }

    loadInternships();
    loadSaved();

    window.addEventListener(AUTH_CHANGE_EVENT, loadSaved);
    return () => {
      cancelled = true;
      window.removeEventListener(AUTH_CHANGE_EVENT, loadSaved);
    };
  }, [reloadTick]);

  const locations = useMemo(
    () => ["All", ...new Set(internships.map((i) => i.location).filter(Boolean))],
    [internships]
  );

  const skills = useMemo(() => {
    const merged = [
      ...internships.flatMap((i) => i.skills || []),
      ...curatedSkills,
      ...selectedSkills,
    ];
    const seen = new Set();
    const unique = [];
    for (const s of merged) {
      const key = s.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(s);
      }
    }
    return unique;
  }, [internships, selectedSkills]);

  const addSkillTag = (rawSkill) => {
    const clean = rawSkill.trim();
    if (!clean) return;
    setSelectedSkills((prev) => {
      if (prev.some((s) => s.toLowerCase() === clean.toLowerCase())) return prev;
      return [...prev, clean];
    });
  };

  const removeSkillTag = (skillToRemove) => {
    setSelectedSkills((prev) =>
      prev.filter((s) => s.toLowerCase() !== skillToRemove.toLowerCase())
    );
  };

  const filtered = useMemo(() => {
    const matches = internships
      .map((item) => {
        const q = search.trim().toLowerCase();
        const matchesSearch =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.organization.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          item.skills.some((s) => s.toLowerCase().includes(q));

        const matchesCategory = category === "All" || item.category === category;
        const matchesMode = mode === "All" || item.mode === mode;
        const matchesLocation = location === "All" || item.location === location;

        const isUnpaid = item.stipend.toLowerCase().includes("unpaid");
        const matchesCompensation =
          compensation === "All" ||
          (compensation === "Paid Stipend" && !isUnpaid) ||
          (compensation === "Unpaid" && isUnpaid);

        const months = parseDurationMonths(item.duration);
        const matchesDuration =
          duration === "All" ||
          (duration === "1 - 3 Months" && months >= 1 && months <= 3) ||
          (duration === "3 - 6 Months" && months >= 3 && months <= 6) ||
          (duration === "6+ Months" && months >= 6);

        let skillMatchCount = 0;
        let matchesSkill = true;
        if (selectedSkills.length > 0) {
          skillMatchCount = selectedSkills.filter((sk) => {
            const needle = sk.toLowerCase();
            return (
              item.skills.some((itemSkill) =>
                itemSkill.toLowerCase().includes(needle)
              ) ||
              item.title.toLowerCase().includes(needle) ||
              item.description.toLowerCase().includes(needle)
            );
          }).length;
          matchesSkill = skillMatchCount > 0;
        }

        const passed =
          matchesSearch &&
          matchesCategory &&
          matchesMode &&
          matchesLocation &&
          matchesCompensation &&
          matchesDuration &&
          matchesSkill;

        return { item, passed, skillMatchCount };
      })
      .filter((entry) => entry.passed);

    if (selectedSkills.length > 0) {
      matches.sort((a, b) => b.skillMatchCount - a.skillMatchCount);
    }

    return matches.map((entry) => entry.item);
  }, [
    internships,
    search,
    category,
    mode,
    location,
    selectedSkills,
    compensation,
    duration,
  ]);

  const selectedInternship = useMemo(
    () => filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? null,
    [filtered, selectedId]
  );

  const toggleSave = async (id) => {
    setSaveNotice("");
    const session = getCachedSession();
    if (session?.user?.role !== "student") {
      setSaveNotice("Sign in as a Student to save internships to your dashboard.");
      setTimeout(() => setSaveNotice(""), 4000);
      return;
    }

    const wasSaved = savedIds.includes(id);
    setSavedIds((prev) =>
      wasSaved ? prev.filter((item) => item !== id) : [...prev, id]
    );
    try {
      if (wasSaved) {
        await internshipApi.unsave(id);
      } else {
        await internshipApi.save(id);
      }
    } catch (err) {
      setSavedIds((prev) =>
        wasSaved ? [...prev, id] : prev.filter((item) => item !== id)
      );
      setSaveNotice(err?.message || "Could not update saved internships.");
      setTimeout(() => setSaveNotice(""), 4000);
    }
  };

  const activeFilters = [
    category !== "All" && { key: "Category", value: category, clear: () => setCategory("All") },
    ...selectedSkills.map((sk) => ({
      key: "Skill",
      value: sk,
      clear: () => removeSkillTag(sk),
    })),
    location !== "All" && { key: "Location", value: location, clear: () => setLocation("All") },
    mode !== "All" && { key: "Mode", value: mode, clear: () => setMode("All") },
    compensation !== "All" && {
      key: "Stipend",
      value: compensation,
      clear: () => setCompensation("All"),
    },
    duration !== "All" && {
      key: "Duration",
      value: duration,
      clear: () => setDuration("All"),
    },
  ].filter(Boolean);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setMode("All");
    setLocation("All");
    setSelectedSkills([]);
    setCustomSkillInput("");
    setCompensation("All");
    setDuration("All");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Banner */}
      <section className="border-b border-slate-200 bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            INTERNSHIPS
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Internships on SHADENZA
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Hands-on experience for students ready to apply what they learn in
            real work environments. Verified organizations only.
          </p>

          {/* Mobile Search + Filter Toggle */}
          <div className="mt-5 flex items-center gap-2.5 lg:hidden">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search role, company, skill..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-base text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                mobileFiltersOpen || activeFilters.length > 0
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
              {activeFilters.length > 0 && (
                <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] text-white">
                  {activeFilters.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Main 3-Column Discovery & Detail Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* LEFT COLUMN: Filters Sidebar */}
          <aside
            className={`lg:col-span-3 lg:sticky lg:top-20 ${
              mobileFiltersOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">Filters</h2>
                {(search || activeFilters.length > 0) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Desktop Search inside Filter Sidebar */}
              <div className="mt-4 hidden lg:block">
                <label className="mb-1.5 block text-xs font-medium text-slate-500">
                  Search
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Role, company, skill..."
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <SearchableFilter
                  label="Category"
                  value={category}
                  options={categories}
                  onChange={setCategory}
                  placeholder="Search category..."
                />

                <SearchableFilter
                  label="Skills"
                  value={selectedSkills}
                  options={skills}
                  onChange={setSelectedSkills}
                  placeholder="Search or type custom skill..."
                  multiple
                  allowCustom
                />

                {/* Quick Type & Add Custom Skill */}
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5">
                  <label className="block text-[11px] font-medium text-slate-500">
                    Add custom skill (comma or Enter)
                  </label>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <input
                      type="text"
                      value={customSkillInput}
                      onChange={(e) => setCustomSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          customSkillInput
                            .split(",")
                            .forEach((part) => addSkillTag(part));
                          setCustomSkillInput("");
                        }
                      }}
                      placeholder="e.g. Python, Node.js..."
                      className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm sm:text-xs text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        customSkillInput
                          .split(",")
                          .forEach((part) => addSkillTag(part));
                        setCustomSkillInput("");
                      }}
                      disabled={!customSkillInput.trim()}
                      className="shrink-0 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
                    >
                      Add
                    </button>
                  </div>

                  {selectedSkills.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedSkills.map((sk) => (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => removeSkillTag(sk)}
                          className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <span>{sk}</span>
                          <X className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <SearchableFilter
                  label="Location"
                  value={location}
                  options={locations}
                  onChange={setLocation}
                  placeholder="Search location..."
                />

                <SearchableFilter
                  label="Mode"
                  value={mode}
                  options={modes}
                  onChange={setMode}
                  placeholder="Search mode..."
                />
              </div>

              {/* Quick Mode Chips */}
              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-xs font-medium text-slate-500">Work Mode</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {modes.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                        mode === m
                          ? "bg-blue-600 text-white"
                          : "border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Compensation Chips */}
              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="text-xs font-medium text-slate-500">Compensation</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {compensations.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCompensation(c)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                        compensation === c
                          ? "bg-blue-600 text-white"
                          : "border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration Chips */}
              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="text-xs font-medium text-slate-500">Duration</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {durations.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                        duration === d
                          ? "bg-blue-600 text-white"
                          : "border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* CENTER COLUMN: Internship Cards List */}
          <div className="min-w-0 lg:col-span-4">
            {/* Count + Active Filter Pills */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-slate-600">
                Showing{" "}
                <span className="font-bold text-slate-900">{filtered.length}</span>{" "}
                approved internships
              </p>

              {activeFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeFilters.map((f) => (
                    <button
                      key={`${f.key}-${f.value}`}
                      type="button"
                      onClick={f.clear}
                      className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                    >
                      <span>
                        {f.key}: {f.value}
                      </span>
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {saveNotice && (
              <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800">
                {saveNotice}
              </div>
            )}

            {loadingList ? (
              <div className="space-y-3.5">
                {[1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
                  />
                ))}
              </div>
            ) : loadError ? (
              <div className="rounded-2xl border border-rose-200 bg-white p-10 text-center shadow-2xs">
                <p className="text-base font-bold text-slate-900">
                  Could Not Load Internships
                </p>
                <p className="mt-1.5 text-sm text-slate-600">{loadError}</p>
                <button
                  type="button"
                  onClick={() => setReloadTick((prev) => prev + 1)}
                  className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Retry
                </button>
              </div>
            ) : internships.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-2xs">
                <p className="text-base font-bold text-slate-900">
                  No Live Internships Available Yet
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Verified organizations have not published open roles yet. Check back soon!
                </p>
                <Link
                  href="/organization/login"
                  className="mt-4 inline-block rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Post an Internship
                </Link>
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-2xs">
                <p className="text-base font-bold text-slate-900">
                  No matching internships found
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Try clearing your filters or searching for another skill.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filtered.map((item) => {
                  const isSaved = savedIds.includes(item.id);
                  const isSelected = selectedInternship?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(item.id);
                        }
                      }}
                      className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                        isSelected
                          ? "border-blue-600 bg-white ring-2 ring-blue-100 shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300 shadow-2xs"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
                            <span>{item.organization}</span>
                            {item.verified && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                                <ShieldCheck className="h-3 w-3" /> Verified
                              </span>
                            )}
                          </div>
                          <h2 className="mt-1.5 text-base font-bold text-slate-900 leading-snug">
                            {item.title}
                          </h2>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(item.id);
                          }}
                          aria-label="Save internship"
                          className={`shrink-0 rounded-lg border p-2 transition-colors ${
                            isSaved
                              ? "border-blue-600 bg-blue-50 text-blue-600"
                              : "border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-700"
                          }`}
                        >
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2.5 py-1 border border-slate-200">
                          <MapPin className="h-3.5 w-3.5 text-blue-600" />
                          {item.location}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2.5 py-1 border border-slate-200">
                          <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                          {item.mode}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#F8FAFC] px-2.5 py-1 border border-slate-200">
                          <Clock className="h-3.5 w-3.5 text-blue-600" />
                          {item.duration}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.skills.slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                        <div>
                          <p className="text-[11px] text-slate-500">Stipend</p>
                          <p className="text-sm font-bold text-slate-900">
                            {item.stipend}
                          </p>
                        </div>
                        <Link
                          href={`/internships/${item.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                          View &amp; Apply
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Full Detail Preview Panel (Desktop) */}
          <aside className="hidden lg:col-span-5 lg:block lg:sticky lg:top-20">
            {selectedInternship ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
                      <span>{selectedInternship.organization}</span>
                      {selectedInternship.verified && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                          <ShieldCheck className="h-3.5 w-3.5" /> Verified Organization
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                      {selectedInternship.title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Posted {selectedInternship.postedAt} • {selectedInternship.category}
                    </p>
                  </div>

                  <Link
                    href={`/internships/${selectedInternship.id}`}
                    title="Open dedicated page"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  >
                    <span>Full page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-slate-700">
                    <MapPin className="h-3.5 w-3.5 text-blue-600" />
                    {selectedInternship.location}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-slate-700">
                    <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                    {selectedInternship.mode} • {selectedInternship.commitment}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-blue-600" />
                    {selectedInternship.duration}
                  </span>
                  <span className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-semibold text-blue-700">
                    {selectedInternship.stipend}
                  </span>
                </div>

                {/* Quick Meta Grid */}
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-xs">
                  <div>
                    <p className="text-[11px] text-slate-500">Start Date</p>
                    <p className="font-semibold text-slate-900">
                      {selectedInternship.startDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">Openings</p>
                    <p className="font-semibold text-slate-900">
                      {selectedInternship.openings} positions
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">Apply By</p>
                    <p className="font-semibold text-slate-900">
                      {selectedInternship.deadline}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-5">
                  <h3 className="text-sm font-bold text-slate-900">Role Overview</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {selectedInternship.description}
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-bold text-slate-900">
                    Key Responsibilities
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                    {selectedInternship.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-bold text-slate-900">Required Skills</h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedInternship.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedInternship.perks?.length > 0 && (
                  <div className="mt-5">
                    <h3 className="text-sm font-bold text-slate-900">Perks &amp; Benefits</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedInternship.perks.map((perk) => (
                        <span
                          key={perk}
                          className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700"
                        >
                          {perk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedInternship.eligibility && (
                  <div className="mt-5">
                    <h3 className="text-sm font-bold text-slate-900">Who Can Apply</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {selectedInternship.eligibility}
                    </p>
                  </div>
                )}

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <InternshipActions
                    key={selectedInternship.id}
                    internshipId={selectedInternship.id}
                    internshipTitle={selectedInternship.title}
                    organization={selectedInternship.organization}
                    screeningQuestion={selectedInternship.screeningQuestion}
                  />
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Select an internship from the list to view full details.
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
