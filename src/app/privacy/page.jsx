export const metadata = {
  title: "Privacy Policy",
  description: "SHADENZA privacy policy and data protection practices.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-[70vh] bg-[#F8FAFC] py-12 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 space-y-5">
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            SHADENZA respects your privacy. Student profiles, resumes, and
            application data are shared only with verified organizations to which
            you explicitly apply, and authorized platform administrators.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            For any privacy-related requests, contact us at{" "}
            <a href="mailto:s4hadenza@gmail.com" className="font-medium text-blue-600 underline">
              s4hadenza@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
