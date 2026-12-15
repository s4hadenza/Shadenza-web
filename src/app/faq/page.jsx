export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about SHADENZA internships, organizations, and student accounts.",
};

const faqs = [
  {
    q: "Are all internships on SHADENZA verified?",
    a: "Yes. Every organization is reviewed and verified by our Admin team during registration before their account is activated, so students only see opportunities from trusted organizations.",
  },
  {
    q: "Is SHADENZA free for students?",
    a: "Yes, creating a student profile, browsing internships, and applying is completely free.",
  },
  {
    q: "When will Jobs and Freelance be available?",
    a: "Right now we are focused on launching verified Internships. Jobs and Freelance are marked Coming Soon and will launch in the next phase.",
  },
  {
    q: "How do organizations post an internship?",
    a: "Organizations register on the platform, get verified once by Admin, and can then publish internship listings directly from their dashboard.",
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-[75vh] bg-[#F8FAFC] py-12 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          FAQ
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <div className="mt-8 space-y-4 sm:mt-10">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
            >
              <h2 className="text-base font-bold text-slate-900">{item.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
