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

const aboutValues = [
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

export default function HomePage() {
  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* 1. HERO SECTION */}
      <section className="hero-cosmic-bg relative overflow-hidden border-b border-slate-200">
        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Left Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-blue-700">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Your Talent. Infinite Possibilities.
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.1]">
                Discover Opportunities.{" "}
                <span className="text-blue-600 block sm:inline">
                  Build Your Future.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                SHADENZA connects students with genuine internships, jobs and
                freelance work from verified organizations — so you can focus on
                growing your skills, not filtering out noise.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#opportunities"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700"
                >
                  <span>Explore Opportunities</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-blue-600" />
                  <span>How SHADENZA Works</span>
                </Link>
              </div>
            </div>

            {/* Right 3D Visual + Floating Light Cards */}
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                <Image
                  src="/images/hero-cap.jpg"
                  alt="SHADENZA 3D Career Platform Visual"
                  width={540}
                  height={420}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>

              {/* Floating Card 1: Internships */}
              <div className="absolute left-3 top-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md sm:-left-4 sm:top-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">Internships</p>
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    Verified Roles
                  </p>
                </div>
              </div>

              {/* Floating Card 2: Students */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md sm:-right-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">Students</p>
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-blue-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    Skill First
                  </p>
                </div>
              </div>

              {/* Floating Card 3: Remote & Hybrid */}
              <div className="absolute bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Globe className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    Remote &amp; Hybrid
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    Global Access
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Honest Bottom Trust Bar (No Fake Claims) */}
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-6 py-4 shadow-xs sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Verified Organizations Only
                </p>
                <p className="text-[11px] text-slate-600">
                  Admin-reviewed before going live
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:border-x sm:border-slate-200 sm:px-6">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Target className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Skill-First Matching
                </p>
                <p className="text-[11px] text-slate-600">
                  Your skills come before connections
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:pl-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  100% Genuine Internships
                </p>
                <p className="text-[11px] text-slate-600">
                  Zero fake or recycled listings
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SHADENZA SECTION (Moved below Hero) */}
      <section id="about" className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                ABOUT SHADENZA
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Talent deserves real opportunities.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                We&apos;re building the career platform we wished existed — honest,
                focused, and made for the next generation of talent.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
              >
                <span>See How It Works</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                OUR MISSION
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                Trustworthy opportunities for every student
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To make it simple for every student to find genuine internships
                from verified organizations that match their skills and potential.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                OUR VISION
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                Skills over connections
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                A world where talent — not personal connections — decides who gets
                the chance to learn, work, and grow.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutValues.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <h3 className="text-base font-semibold text-slate-900">{v.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OPPORTUNITIES SECTION (Original 3-Card Layout: Internships Live, Jobs & Freelance Coming Soon) */}
      <section id="opportunities" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            OPPORTUNITIES
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Three paths. One platform.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            We&apos;re preparing our first verified opportunities. Each category
            opens as soon as genuine listings are ready.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Internships (ACTIVE / LIVE) */}
          <div className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-white p-7 shadow-sm ring-1 ring-blue-100">
            <div>
              <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                LIVE NOW
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Internships</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Hands-on experience for students ready to apply what they learn
                in real work environments.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  Remote, hybrid and on-site roles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  Verified organizations only
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  Clear role expectations
                </li>
              </ul>
            </div>
            <Link
              href="/internships"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Explore Internships <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 2: Jobs (COMING SOON) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs">
            <div>
              <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                COMING SOON
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Jobs</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Entry-level and early-career positions for graduates taking their
                first professional step.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400 shrink-0" />
                  Full-time and part-time roles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400 shrink-0" />
                  Transparent role details
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400 shrink-0" />
                  Direct application process
                </li>
              </ul>
            </div>
            <Link
              href="/jobs"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-600"
            >
              Learn more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 3: Freelance (COMING SOON) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs">
            <div>
              <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                COMING SOON
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Freelance</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Project-based work for independent talent who want to build a
                portfolio on their terms.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400 shrink-0" />
                  Short and long-term projects
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400 shrink-0" />
                  Work from anywhere
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400 shrink-0" />
                  Skill-based matching
                </li>
              </ul>
            </div>
            <Link
              href="/freelance"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-600"
            >
              Learn more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY SHADENZA */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              WHY SHADENZA
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Why Choose SHADENZA?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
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
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-blue-300"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FOR STUDENTS & FOR ORGANIZATIONS */}
      <section className="mx-auto max-w-7xl space-y-20 px-4 py-20 sm:px-6 lg:px-8">
        {/* For Students (Image Left, Text Right) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
            <Image
              src="/images/for-students.jpg"
              alt="Students starting their career with confidence on SHADENZA"
              width={560}
              height={420}
              className="h-auto w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-700">
              <GraduationCap className="h-3.5 w-3.5 text-blue-600" />
              FOR STUDENTS
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Start your career with{" "}
              <span className="text-blue-600">confidence.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you&apos;re looking for your first internship, a graduate
              role or freelance projects, SHADENZA helps you find opportunities
              you can trust.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                Explore internships, jobs and freelance work in one place
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                Apply only to opportunities from verified organizations
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                Understand each role clearly before you apply
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                Start building real experience early in your career
              </li>
            </ul>
            <Link
              href="/student/login"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Register as a student <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* For Organizations (Text Left, Image Right) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-700">
              <Users className="h-3.5 w-3.5 text-blue-600" />
              FOR ORGANIZATIONS
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Connect with{" "}
              <span className="text-blue-600">emerging talent.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Startups, companies, NGOs and institutions can partner with SHADENZA
              to offer meaningful opportunities to motivated students.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                Reach motivated students and early-career talent
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                Publish internships, jobs or freelance projects
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                Build your employer presence with a trusted platform
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                Partner with us as we launch our first opportunities
              </li>
            </ul>
            <Link
              href="/organization/login"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Register your organization <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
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

      {/* 6. COLLABORATE CTA */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            COLLABORATE
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Let&apos;s build together.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Interested in hiring, partnering or collaborating with SHADENZA? Send
            us an enquiry and our team will get back to you.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Send an enquiry <Zap className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
