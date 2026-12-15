import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "How It Works",
  description:
    "See how SHADENZA works for students, organizations, and admins.",
};

const steps = [
  {
    num: "01",
    title: "Organizations Register",
    desc: "Companies, startups, and NGOs create an account and submit their organization details.",
  },
  {
    num: "02",
    title: "Admin Verifies Organization",
    desc: "Our admin team verifies every organization once during onboarding before they can publish internships.",
  },
  {
    num: "03",
    title: "Students Discover & Apply",
    desc: "Students filter verified internships by skills, category, location, or mode and apply in one click.",
  },
  {
    num: "04",
    title: "Shortlist & Email Updates",
    desc: "Organizations shortlist applicants and students receive real-time status & email notifications.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-[80vh] bg-[#F8FAFC] py-12 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          HOW IT WORKS
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-5xl">
          Simple, verified, and transparent.
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-600 sm:text-base">
          Every organization on SHADENZA is verified by our Admin team during
          onboarding so students never waste time on fake listings.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-600">
                {s.num}
              </span>
              <h2 className="mt-3 text-lg font-bold text-slate-900">
                {s.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:gap-4">
          <Link
            href="/internships"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Browse Internships <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/organization/login"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Register Organization
          </Link>
        </div>
      </div>
    </div>
  );
}
