"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#050811] py-16 text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          COLLABORATE &amp; CONTACT
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          Let&apos;s build together.
        </h1>
        <p className="mt-3 text-sm text-slate-400 sm:text-base">
          Interested in hiring, partnering, or collaborating with SHADENZA?
          Send us an enquiry and our team will get back to you.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-5">
              <Mail className="h-5 w-5 text-sky-400" />
              <h3 className="mt-3 text-sm font-semibold text-white">Email</h3>
              <a
                href="mailto:s4hadenza@gmail.com"
                className="mt-1 block text-xs text-sky-400 hover:underline"
              >
                s4hadenza@gmail.com
              </a>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-5">
              <h3 className="text-sm font-semibold text-white">
                Hiring partnerships
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Offer internships, jobs or freelance projects.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0f172a]/70 p-5">
              <h3 className="text-sm font-semibold text-white">
                Campus collaborations
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Universities and colleges reaching more students.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 rounded-2xl border border-white/10 bg-[#0f172a]/70 p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <h2 className="text-xl font-bold text-white">
                  Enquiry Received!
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Thank you for reaching out. Our team will get back to you
                  shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Full name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Work email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@organization.com"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Enquiry type
                  </label>
                  <select className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none">
                    <option>Hiring partnership</option>
                    <option>University / college collaboration</option>
                    <option>Community partnership</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us how you'd like to collaborate..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#050811] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110"
                >
                  Send enquiry <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
