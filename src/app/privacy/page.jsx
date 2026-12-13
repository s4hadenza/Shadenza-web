export const metadata = {
  title: "Privacy Policy",
  description: "SHADENZA privacy policy and data protection practices.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-[70vh] bg-[#050811] py-16 text-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-slate-400">
          SHADENZA respects your privacy. Student profiles, resumes, and
          application data are shared only with verified organizations to which
          you explicitly apply, and authorized platform administrators.
        </p>
        <p className="text-sm leading-relaxed text-slate-400">
          For any privacy-related requests, contact us at{" "}
          <a href="mailto:s4hadenza@gmail.com" className="text-sky-400 underline">
            s4hadenza@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
