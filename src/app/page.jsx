import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Globe,
  GraduationCap,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

const whyFeatures = [
  {
    icon: ShieldCheck,
    title: "Genuine opportunities",
    desc: "Every organization is reviewed before an opportunity goes live. No fake or recycled listings.",
  },
  {
    icon: Briefcase,
    title: "One platform, three paths",
    desc: "Internships, jobs and freelance work in a single, focused place built for early careers.",
  },
  {
    icon: GraduationCap,
    title: "Built for students",
    desc: "Clear role details and a simple experience designed around how students actually search.",
  },
  {
    icon: Globe,
    title: "Global mindset",
    desc: "Remote-friendly by design, opening doors to opportunities beyond your city.",
  },
  {
    icon: Target,
    title: "Skill-first matching",
    desc: "Focus on what you can do — your skills and potential come before your network.",
  },
  {
    icon: Sparkles,
    title: "Clean & distraction-free",
    desc: "No noise, no clutter. Just the information you need to make your next move.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#050811] text-white">
      {/* 1. HERO SECTION */}
      <section className="hero-cosmic-bg relative overflow-hidden border-b border-white/10">
        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Left Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-sky-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                Your Talent. Infinite Possibilities.
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                Discover Opportunities.{" "}
                <span className="text-gradient-brand block sm:inline">
                  Build Your Future.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                SHADENZA connects students with genuine internships, jobs and
                freelance work from verified organizations — so you can focus on
                growing your skills, not filtering out noise.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#opportunities"
                  className="btn-gradient-brand inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all"
                >
                  <span>Explore Opportunities</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/10"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-sky-400" />
                  <span>How SHADENZA Works</span>
                </Link>
              </div>
            </div>

            {/* Right 3D Visual + Floating Glass Cards */}
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#050811] shadow-[0_0_60px_rgba(56,189,248,0.18)]">
                <Image
                  src="/images/hero-cap.jpg"
                  alt="SHADENZA 3D Career Platform Visual"
                  width={540}
                  height={420}
                  priority
                  className="h-auto w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/65 via-transparent to-[#050811]/30" />
              </div>

              {/* Floating Card 1: Internships */}
              <div className="absolute left-3 top-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0b1120]/85 px-4 py-2.5 shadow-2xl backdrop-blur-xl sm:-left-4 sm:top-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Internships</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Verified Roles
                  </p>
                </div>
              </div>

              {/* Floating Card 2: Students */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0b1120]/85 px-4 py-2.5 shadow-2xl backdrop-blur-xl sm:-right-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Students</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-sky-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    Skill First
                  </p>
                </div>
              </div>

              {/* Floating Card 3: Remote & Hybrid */}
              <div className="absolute bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0b1120]/85 px-4 py-2.5 shadow-2xl backdrop-blur-xl sm:bottom-7 sm:left-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
                  <Globe className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Remote &amp; Hybrid
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] text-purple-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                    Global Access
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Honest Bottom Trust Bar (No Fake Claims) */}
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#0b1120]/75 px-6 py-4 backdrop-blur-md sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">
                  Verified Organizations Only
                </p>
                <p className="text-[11px] text-slate-400">
                  Admin-reviewed before going live
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:border-x sm:border-white/10 sm:px-6">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <Target className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">
                  Skill-First Matching
                </p>
                <p className="text-[11px] text-slate-400">
                  Your skills come before connections
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:pl-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">
                  100% Genuine Internships
                </p>
                <p className="text-[11px] text-slate-400">
                  Zero fake or recycled listings
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OPPORTUNITIES SECTION (Original 3-Card Layout: Internships Live, Jobs & Freelance Coming Soon) */}
      <section id="opportunities" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            OPPORTUNITIES
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Three paths. One platform.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            We&apos;re preparing our first verified opportunities. Each category
            opens as soon as genuine listings are ready.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Internships (ACTIVE / LIVE) */}
          <div className="flex flex-col justify-between rounded-2xl border border-sky-500/35 bg-[#0f172a]/80 p-7 shadow-lg shadow-sky-500/5">
            <div>
              <span className="inline-block rounded-full bg-sky-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                LIVE NOW
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">Internships</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Hands-on experience for students ready to apply what they learn
                in real work environments.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0" />
                  Remote, hybrid and on-site roles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0" />
                  Verified organizations only
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0" />
                  Clear role expectations
                </li>
              </ul>
            </div>
            <Link
              href="/internships"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300"
            >
              Explore Internships <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 2: Jobs (COMING SOON) */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f172a]/60 p-7">
            <div>
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                COMING SOON
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">Jobs</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Entry-level and early-career positions for graduates taking their
                first professional step.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-500 shrink-0" />
                  Full-time and part-time roles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-500 shrink-0" />
                  Transparent role details
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-500 shrink-0" />
                  Direct application process
                </li>
              </ul>
            </div>
            <Link
              href="/jobs"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
            >
              Learn more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 3: Freelance (COMING SOON) */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0f172a]/60 p-7">
            <div>
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                COMING SOON
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">Freelance</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Project-based work for independent talent who want to build a
                portfolio on their terms.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-500 shrink-0" />
                  Short and long-term projects
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-500 shrink-0" />
                  Work from anywhere
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-500 shrink-0" />
                  Skill-based matching
                </li>
              </ul>
            </div>
            <Link
              href="/freelance"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
            >
              Learn more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. WHY SHADENZA */}
      <section className="border-y border-white/10 bg-[#060a15]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              WHY SHADENZA
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Why Choose SHADENZA?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              We&apos;re building the career platform we wished existed — honest,
              focused and made for the next generation of talent.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 hover:border-sky-500/30 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FOR STUDENTS & FOR ORGANIZATIONS */}
      <section className="mx-auto max-w-7xl space-y-20 px-4 py-20 sm:px-6 lg:px-8">
        {/* For Students (Image Left, Text Right) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#050811] shadow-[0_0_50px_rgba(56,189,248,0.14)]">
            <Image
              src="/images/for-students.jpg"
              alt="Students starting their career with confidence on SHADENZA"
              width={560}
              height={420}
              className="h-auto w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-sky-300">
              <GraduationCap className="h-3.5 w-3.5 text-sky-400" />
              FOR STUDENTS
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Start your career with{" "}
              <span className="text-sky-400">confidence.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Whether you&apos;re looking for your first internship, a graduate
              role or freelance projects, SHADENZA helps you find opportunities
              you can trust.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                Explore internships, jobs and freelance work in one place
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                Apply only to opportunities from verified organizations
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                Understand each role clearly before you apply
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                Start building real experience early in your career
              </li>
            </ul>
            <Link
              href="/student/login"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:brightness-110"
            >
              Register as a student <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* For Organizations (Text Left, Image Right) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-sky-300">
              <Users className="h-3.5 w-3.5 text-sky-400" />
              FOR ORGANIZATIONS
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Connect with{" "}
              <span className="text-sky-400">emerging talent.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Startups, companies, NGOs and institutions can partner with SHADENZA
              to offer meaningful opportunities to motivated students.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                Reach motivated students and early-career talent
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                Publish internships, jobs or freelance projects
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                Build your employer presence with a trusted platform
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                Partner with us as we launch our first opportunities
              </li>
            </ul>
            <Link
              href="/organization/login"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:brightness-110"
            >
              Register your organization <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#050811] shadow-[0_0_50px_rgba(56,189,248,0.14)]">
            <Image
              src="/images/for-organizations.jpg"
              alt="Organizations connecting with emerging student talent on SHADENZA"
              width={560}
              height={420}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. COLLABORATE CTA */}
      <section className="border-t border-white/10 bg-[#060a15]">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            COLLABORATE
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s build together.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Interested in hiring, partnering or collaborating with SHADENZA? Send
            us an enquiry and our team will get back to you.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:brightness-110"
            >
              Send an enquiry <Zap className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
