"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { sampleInternships } from "@/data/internships";
import { internshipApi, normalizeInternship } from "@/lib/api";
import InternshipActions from "@/components/InternshipActions";

export default function InternshipDetailClient({ id }) {
  const sampleMatch = sampleInternships.find((item) => item.id === id) || null;
  const [internship, setInternship] = useState(sampleMatch);
  const [loading, setLoading] = useState(!sampleMatch);
  const [notFoundError, setNotFoundError] = useState(false);

  useEffect(() => {
    if (!id || sampleMatch) return;
    let cancelled = false;

    internshipApi
      .getPublicById(id)
      .then((res) => {
        if (cancelled) return;
        const normalized = normalizeInternship(res?.data?.internship);
        if (normalized) {
          setInternship(normalized);
          setNotFoundError(false);
        } else {
          setNotFoundError(true);
        }
      })
      .catch(() => {
        if (!cancelled) setNotFoundError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, sampleMatch]);

  if (loading) {
    return (
      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:mt-6 sm:p-10">
        <div className="h-5 w-40 animate-pulse rounded-md bg-slate-200" />
        <div className="mt-4 h-8 w-2/3 animate-pulse rounded-md bg-slate-200" />
        <div className="mt-6 h-24 w-full animate-pulse rounded-2xl bg-slate-100" />
      </div>
    );
  }

  if (notFoundError || !internship) {
    return (
      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:mt-6 sm:p-12">
        <h1 className="text-xl font-bold text-slate-900">Internship Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          This internship may have expired, been closed, or moved.
        </p>
        <Link
          href="/internships"
          className="mt-5 inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Browse Active Internships
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:mt-6 sm:p-10">
      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700">
        <span>{internship.organization}</span>
        {internship.verified && (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Verified Organization
          </span>
        )}
      </div>

      <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
        {internship.title}
      </h1>

      <div className="mt-5 flex flex-wrap gap-2.5 text-xs text-slate-700">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5">
          <MapPin className="h-3.5 w-3.5 text-blue-600" />
          {internship.location}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5">
          <Briefcase className="h-3.5 w-3.5 text-blue-600" />
          {internship.mode} {internship.commitment ? `• ${internship.commitment}` : ""}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5">
          <Clock className="h-3.5 w-3.5 text-blue-600" />
          {internship.duration}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-semibold text-blue-700">
          Stipend: {internship.stipend}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs sm:grid-cols-4">
        <div>
          <p className="text-[11px] text-slate-500">Category</p>
          <p className="mt-0.5 font-semibold text-slate-900">{internship.category}</p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Start Date</p>
          <p className="mt-0.5 font-semibold text-slate-900">{internship.startDate || "Immediate"}</p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Openings</p>
          <p className="mt-0.5 font-semibold text-slate-900">{internship.openings || 1} positions</p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Apply By</p>
          <p className="mt-0.5 font-semibold text-slate-900">{internship.deadline || "Open"}</p>
        </div>
      </div>

      <div className="mt-7 border-t border-slate-200 pt-6">
        <h2 className="text-lg font-bold text-slate-900">About the Role</h2>
        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
          {internship.description}
        </p>
      </div>

      {internship.responsibilities?.length > 0 && (
        <div className="mt-7">
          <h2 className="text-lg font-bold text-slate-900">
            Key Responsibilities
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
            {internship.responsibilities.map((resp) => (
              <li key={resp} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {internship.skills?.length > 0 && (
        <div className="mt-7">
          <h2 className="text-lg font-bold text-slate-900">Skills Required</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {internship.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {internship.perks?.length > 0 && (
        <div className="mt-7">
          <h2 className="text-lg font-bold text-slate-900">Perks &amp; Benefits</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {internship.perks.map((perk) => (
              <span
                key={perk}
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
              >
                {perk}
              </span>
            ))}
          </div>
        </div>
      )}

      {internship.eligibility && (
        <div className="mt-7">
          <h2 className="text-lg font-bold text-slate-900">Who Can Apply</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {internship.eligibility}
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:mt-10 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500">
          Posted {internship.postedAt} • Verified Organization
        </p>
        <InternshipActions
          internshipId={internship.id}
          internshipTitle={internship.title}
          organization={internship.organization}
          screeningQuestion={internship.screeningQuestion}
        />
      </div>
    </div>
  );
}
