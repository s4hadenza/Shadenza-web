import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import InternshipDetailClient from "@/components/InternshipDetailClient";

export const metadata = {
  title: "Internship Details | SHADENZA",
  description: "View verified internship details and apply on SHADENZA.",
};

async function InternshipDetailContent({ params }) {
  const { id } = await params;
  return <InternshipDetailClient id={id} />;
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
