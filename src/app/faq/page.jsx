export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about SHADENZA internships, organizations, and student accounts.",
};

const faqs = [
  {
    q: "Are all internships on SHADENZA verified?",
    a: "Yes. Every organization is reviewed by our Admin team before their account is activated, and every internship is approved before being published.",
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
    a: "Organizations register on the platform, wait for Admin approval, and then create internship listings from their dashboard.",
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-[75vh] bg-[#050811] py-16 text-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          FAQ
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <div className="mt-10 space-y-4">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6"
            >
              <h2 className="text-base font-semibold text-white">{item.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
