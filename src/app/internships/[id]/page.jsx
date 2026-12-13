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

export default async function InternshipDetailPage({ params }) {
  const { id } = await params;
  const internship = sampleInternships.find((item) => item.id === id);

  if (!internship) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#050811] py-12 text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/internships"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Internships
        </Link>

        <div className="mt-6 rounded-3xl border border-white/10 bg-[#0f172a]/70 p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-sky-400">
            <span>{internship.organization}</span>
            {internship.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs text-sky-300">
                <ShieldCheck className="h-3.5 w-3.5" /> Verified Organization
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            {internship.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {internship.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-1.5">
              <Briefcase className="h-3.5 w-3.5 text-sky-400" />
              {internship.mode}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-1.5">
              <Clock className="h-3.5 w-3.5 text-sky-400" />
              {internship.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3.5 py-1.5 font-semibold text-sky-300">
              Stipend: {internship.stipend}
            </span>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <h2 className="text-lg font-semibold text-white">About the Role</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {internship.description}
            </p>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-semibold text-white">
              Key Responsibilities
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              {internship.responsibilities.map((resp) => (
                <li key={resp} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-semibold text-white">Skills Required</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {internship.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-[#050811] px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <p className="text-xs text-slate-400">
              Posted {internship.postedAt} • Verified Organization
            </p>
            <InternshipActions
              internshipTitle={internship.title}
              organization={internship.organization}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
