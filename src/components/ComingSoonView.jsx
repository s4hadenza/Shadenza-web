import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ComingSoonView({
  title,
  description,
  icon: Icon,
  sectionTitle,
  bullets,
}) {
  return (
    <div className="min-h-[80vh] bg-[#050811] py-20 text-white">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky-400">
          COMING SOON
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-slate-400">
          {description}
        </p>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-8 text-left">
          <div className="flex items-center gap-3 text-sky-400">
            <Icon className="h-5 w-5" />
            <h2 className="text-lg font-semibold text-white">{sectionTitle}</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {bullets.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/internships"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
          >
            Explore Live Internships <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
          >
            Notify me
          </Link>
        </div>
      </div>
    </div>
  );
}
