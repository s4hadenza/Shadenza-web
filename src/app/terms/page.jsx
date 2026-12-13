export const metadata = {
  title: "Terms of Service",
  description: "SHADENZA terms of service for students and organizations.",
};

export default function TermsPage() {
  return (
    <div className="min-h-[70vh] bg-[#050811] py-16 text-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl font-extrabold">Terms of Service</h1>
        <p className="text-sm leading-relaxed text-slate-400">
          By using SHADENZA, organizations agree to post only genuine,
          accurate internship opportunities. Students agree to provide accurate
          profile and application information.
        </p>
        <p className="text-sm leading-relaxed text-slate-400">
          SHADENZA reserves the right to suspend accounts or unpublish listings
          that violate platform guidelines.
        </p>
      </div>
    </div>
  );
}
