"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Bookmark,
  Briefcase,
  Clock,
  MapPin,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { sampleInternships } from "@/data/internships";
import SearchableFilter from "@/components/SearchableFilter";

const categories = ["All", "Engineering", "Design", "Marketing", "Data & AI"];
const modes = ["All", "Remote", "Hybrid", "On-site"];

export default function InternshipsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [mode, setMode] = useState("All");
  const [location, setLocation] = useState("All");
  const [skill, setSkill] = useState("All");
  const [savedIds, setSavedIds] = useState([]);

  const locations = useMemo(
    () => ["All", ...new Set(sampleInternships.map((i) => i.location))],
    []
  );

  const skills = useMemo(
    () => ["All", ...new Set(sampleInternships.flatMap((i) => i.skills))],
    []
  );

  const filtered = useMemo(() => {
    return sampleInternships.filter((item) => {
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
      const matchesSkill = skill === "All" || item.skills.includes(skill);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesMode &&
        matchesLocation &&
        matchesSkill
      );
    });
  }, [search, category, mode, location, skill]);

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeFilters = [
    category !== "All" && { key: "Category", value: category, clear: () => setCategory("All") },
    skill !== "All" && { key: "Skill", value: skill, clear: () => setSkill("All") },
    location !== "All" && { key: "Location", value: location, clear: () => setLocation("All") },
    mode !== "All" && { key: "Mode", value: mode, clear: () => setMode("All") },
  ].filter(Boolean);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setMode("All");
    setLocation("All");
    setSkill("All");
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white">
      {/* Header */}
      <section className="border-b border-white/10 bg-[#060a15] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            INTERNSHIPS
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Internships on SHADENZA
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Hands-on experience for students ready to apply what they learn in
            real work environments. Verified organizations only.
          </p>

          {/* Search & 4 Searchable Dark-Glass Filters */}
          <div className="mt-8 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#0f172a]/80 p-4 sm:grid-cols-2 lg:grid-cols-6">
            <div className="relative sm:col-span-2">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search role, company, skill..."
                className="w-full rounded-xl border border-white/10 bg-[#050811] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <SearchableFilter
              label="Category"
              value={category}
              options={categories}
              onChange={setCategory}
              placeholder="Search category..."
            />

            <SearchableFilter
              label="Skill"
              value={skill}
              options={skills}
              onChange={setSkill}
              placeholder="Search skill..."
            />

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
        </div>
      </section>

      {/* Listings */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-slate-400">
              Showing{" "}
              <span className="font-semibold text-white">{filtered.length}</span>{" "}
              approved internships
            </p>

            {/* Active Filter Pills */}
            {activeFilters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={f.clear}
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300 hover:bg-sky-500/20"
              >
                <span>
                  {f.key}: {f.value}
                </span>
                <X className="h-3 w-3" />
              </button>
            ))}
          </div>

          {(search || activeFilters.length > 0) && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-sky-400 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0f172a]/60 p-12 text-center">
            <p className="text-lg font-semibold text-white">
              No matching internships found
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Try clearing your filters or searching for another skill.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 transition-colors hover:border-sky-500/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
                          <span>{item.organization}</span>
                          {item.verified && (
                            <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                          )}
                        </div>
                        <h2 className="mt-1.5 text-lg font-bold text-white">
                          {item.title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSave(item.id)}
                        aria-label="Save internship"
                        className={`rounded-lg border p-2 transition-colors ${
                          isSaved
                            ? "border-sky-400 bg-sky-500/20 text-sky-400"
                            : "border-white/10 text-slate-400 hover:text-white"
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                        <MapPin className="h-3.5 w-3.5 text-sky-400" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                        <Briefcase className="h-3.5 w-3.5 text-sky-400" />
                        {item.mode}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                        <Clock className="h-3.5 w-3.5 text-sky-400" />
                        {item.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-400 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-white/10 bg-[#050811] px-2.5 py-1 text-xs text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-xs text-slate-400">Stipend</p>
                      <p className="text-sm font-semibold text-white">
                        {item.stipend}
                      </p>
                    </div>
                    <Link
                      href={`/internships/${item.id}`}
                      className="btn-gradient-brand rounded-full px-5 py-2 text-xs font-semibold text-white"
                    >
                      View &amp; Apply
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
