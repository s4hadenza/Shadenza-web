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
    title: "Admin Verifies & Approves",
    desc: "Our admin team verifies every organization and reviews each internship before it goes live.",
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
    <div className="min-h-[80vh] bg-[#050811] py-16 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          HOW IT WORKS
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Simple, verified, and transparent.
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-400 sm:text-base">
          Every internship on SHADENZA goes through a two-step verification
          process so students never waste time on fake listings.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6"
            >
              <span className="text-xs font-bold text-sky-400">{s.num}</span>
              <h2 className="mt-2 text-lg font-semibold text-white">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/internships"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
          >
            Browse Internships <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/organization/login"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
          >
            Register Organization
          </Link>
        </div>
      </div>
    </div>
  );
}
