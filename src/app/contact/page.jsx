"use client";

import { useState } from "react";
import { ExternalLink, Mail, Send } from "lucide-react";
import { contactApi } from "@/lib/api";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState("Hiring partnership");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitting(true);
    try {
      await contactApi.submit({
        fullName: name.trim(),
        workEmail: email.trim(),
        enquiryType,
        message: message.trim(),
      });
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setSubmitError(err?.message || "Failed to send enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-[#F8FAFC] py-10 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          COLLABORATE &amp; CONTACT
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">
          Let&apos;s build together.
        </h1>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          Interested in hiring, partnering, or collaborating with SHADENZA?
          Send us an enquiry and our team will get back to you.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-3 md:gap-8">
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <Mail className="h-5 w-5 text-blue-600" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">Email</h3>
              <a
                href="mailto:s4hadenza@gmail.com"
                className="mt-1 block text-xs font-medium text-blue-600 hover:underline"
              >
                s4hadenza@gmail.com
              </a>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <ExternalLink className="h-5 w-5 text-blue-600" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">Instagram</h3>
              <a
                href="https://www.instagram.com/s4hadenza/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-xs font-medium text-blue-600 hover:underline"
              >
                @s4hadenza
              </a>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900">
                Hiring partnerships
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Offer internships, jobs or freelance projects.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900">
                Campus collaborations
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Universities and colleges reaching more students.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <h2 className="text-xl font-bold text-slate-900">
                  Enquiry Sent Successfully!
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Thank you for reaching out! Your message has been delivered to our team at{" "}
                  <a
                    href="mailto:s4hadenza@gmail.com"
                    className="font-semibold text-blue-600 underline"
                  >
                    s4hadenza@gmail.com
                  </a>
                  . We will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Full name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Work email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Enquiry type
                  </label>
                  <select
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    <option>Hiring partnership</option>
                    <option>University / college collaboration</option>
                    <option>Community partnership</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how you'd like to collaborate..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                {submitError && (
                  <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {submitError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? "Sending..." : "Send enquiry"} <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
