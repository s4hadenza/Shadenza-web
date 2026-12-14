export const metadata = {
  title: "Terms of Service",
  description: "SHADENZA terms of service for students and organizations.",
};

export default function TermsPage() {
  return (
    <div className="min-h-[70vh] bg-[#F8FAFC] py-12 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 space-y-5">
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Terms of Service
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            By using SHADENZA, organizations agree to post only genuine,
            accurate internship opportunities. Students agree to provide accurate
            profile and application information.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            SHADENZA reserves the right to suspend accounts or unpublish listings
            that violate platform guidelines.
          </p>
        </div>
      </div>
    </div>
  );
}
