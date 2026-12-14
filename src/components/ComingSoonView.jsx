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
    <div className="min-h-[80vh] bg-[#F8FAFC] py-14 text-slate-900 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700">
          COMING SOON
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm sm:p-8">
          <div className="flex items-center gap-3 text-blue-600">
            <Icon className="h-5 w-5 shrink-0" />
            <h2 className="text-lg font-bold text-slate-900">{sectionTitle}</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-2.5 sm:items-center">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 sm:mt-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/internships"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Explore Live Internships <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Notify me
          </Link>
        </div>
      </div>
    </div>
  );
}
