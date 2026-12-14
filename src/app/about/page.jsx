import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About",
  description:
    "Learn about SHADENZA's mission, vision, and core values for connecting students with genuine internships.",
};

const values = [
  {
    title: "Honesty first",
    desc: "No fake listings, no recycled posts, and no misleading role descriptions.",
  },
  {
    title: "Transparency",
    desc: "Clear stipends, expectations, and application status updates at every step.",
  },
  {
    title: "Student-centred",
    desc: "Designed around how students actually search, learn, and grow.",
  },
  {
    title: "Built to grow",
    desc: "Starting with Internships, expanding into Jobs and Freelance soon.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-[80vh] bg-[#F8FAFC] py-12 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          ABOUT SHADENZA
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Talent deserves real opportunities.
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-600 sm:text-base">
          We&apos;re building the career platform we wished existed — honest,
          focused, and made for the next generation of talent.
        </p>

        {/* Mission & Vision */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              OUR MISSION
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Trustworthy opportunities for every student
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              To make it simple for every student to find genuine internships
              from verified organizations that match their skills and potential.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              OUR VISION
            </p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              Skills over connections
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              A world where talent — not personal connections — decides who gets
              the chance to learn, work, and grow.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-12 sm:mt-16">
          <h2 className="text-2xl font-bold text-slate-900">Our Values</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <h3 className="text-lg font-semibold text-slate-900">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:mt-14 sm:flex-row sm:gap-4">
          <Link
            href="/how-it-works"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            See How It Works <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
