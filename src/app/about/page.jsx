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
    <div className="bg-[#050811] py-16 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          ABOUT SHADENZA
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Talent deserves real opportunities.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-slate-400">
          We&apos;re building the career platform we wished existed — honest,
          focused, and made for the next generation of talent.
        </p>

        {/* Mission & Vision */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              OUR MISSION
            </p>
            <h2 className="mt-2 text-xl font-bold text-white">
              Trustworthy opportunities for every student
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              To make it simple for every student to find genuine internships
              from verified organizations that match their skills and potential.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              OUR VISION
            </p>
            <h2 className="mt-2 text-xl font-bold text-white">
              Skills over connections
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              A world where talent — not personal connections — decides who gets
              the chance to learn, work, and grow.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white">Our Values</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6"
              >
                <h3 className="text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
          >
            See How It Works <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
