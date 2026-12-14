import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { sampleInternships } from "@/data/internships";
import InternshipActions from "@/components/InternshipActions";

export function generateStaticParams() {
  return sampleInternships.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const internship = sampleInternships.find((item) => item.id === id);
  if (!internship) {
    return { title: "Internship Not Found" };
  }
  return {
    title: `${internship.title} at ${internship.organization}`,
    description: internship.description,
  };
}

async function InternshipDetailContent({ params }) {
  const { id } = await params;
  const internship = sampleInternships.find((item) => item.id === id);

  if (!internship) {
    notFound();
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
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {internship.description}
        </p>
      </div>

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
          internshipTitle={internship.title}
          organization={internship.organization}
          screeningQuestion={internship.screeningQuestion}
        />
      </div>
    </div>
  );
}

export default function InternshipDetailPage({ params }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 text-slate-900 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/internships"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Internships
        </Link>

        <Suspense
          fallback={
            <div className="mt-6 h-96 animate-pulse rounded-3xl border border-slate-200 bg-white p-8" />
          }
        >
          <InternshipDetailContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
