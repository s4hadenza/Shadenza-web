"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authApi, organizationApi, validatePasswordStrength } from "@/lib/api";
import { isEmailAlreadyRegisteredError, loginOrPromptOtp } from "@/lib/authFlows";

export default function OrganizationsPage() {
  const router = useRouter();
  const [step, setStep] = useState("form"); // form | otp | submitted
  const [fullName, setFullName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [website, setWebsite] = useState("");
  const [orgType, setOrgType] = useState("Startup");
  const [about, setAbout] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const pwdErr = validatePasswordStrength(password);
    if (pwdErr) {
      setError(pwdErr);
      return;
    }

    setLoading(true);
    try {
      await authApi.registerOrganization({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        organizationName: orgName.trim(),
        website: website.trim() ? website.trim() : null,
        role: "organization",
      });
      setStep("otp");
    } catch (err) {
      if (isEmailAlreadyRegisteredError(err)) {
        try {
          const result = await loginOrPromptOtp({
            email,
            password,
            fallbackRole: "organization",
          });
          if (result.outcome === "needs_otp") {
            setStep("otp");
            return;
          }
          router.push(result.redirectTo);
          return;
        } catch (loginErr) {
          setError(
            loginErr?.status === 401
              ? "This email is already registered, but the password didn't match. Please sign in using your password."
              : loginErr?.message || "This email is already registered. Please sign in."
          );
          return;
        }
      }
      setError(err?.message || "Organization registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    if (otp.trim().length !== 6) {
      setError("Please enter the 6-digit OTP sent to your work email.");
      return;
    }

    setLoading(true);
    try {
      await authApi.verifyEmail({ email: email.trim(), otp: otp.trim() });
      await authApi.login({ email: email.trim(), password });
      if (about.trim() || orgType) {
        await organizationApi
          .updateProfile({
            orgType,
            about: about.trim(),
            description: about.trim(),
          })
          .catch(() => {});
      }
      setStep("submitted");
    } catch (err) {
      setError(err?.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          FOR ORGANIZATIONS
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Register Your Organization
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Submit your organization for verification. Once approved by Admin, you
          can publish internships and shortlist applicants.
        </p>

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:mt-8 sm:p-8">
          {step === "submitted" ? (
            <div className="py-8 text-center">
              <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                PENDING ADMIN APPROVAL
              </span>
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                Organization Submitted!
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Your work email is verified and your organization is in the
                verification queue.
              </p>
              <button
                type="button"
                onClick={() => router.push("/dashboard/organization")}
                className="mt-6 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Open Organization Dashboard
              </button>
            </div>
          ) : step === "otp" ? (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                Verify Work Email
              </h2>
              <p className="text-xs text-slate-600">
                Enter the 6-digit OTP sent to <span className="font-semibold">{email}</span>.
              </p>
              <input
                required
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-lg font-bold tracking-[0.4em] text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
              />
              {error && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {loading ? "Verifying..." : "Verify & Continue"}
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={async () => {
                    setError("");
                    try {
                      await authApi.resendOtp({ email: email.trim() });
                    } catch (err) {
                      setError(err?.message || "Could not resend OTP.");
                    }
                  }}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Organization Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. NovaTech Labs"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Contact Person Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Priya Mehta"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hr@novatech.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Website / LinkedIn *
                  </label>
                  <input
                    required
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://novatech.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Account Password *
                  </label>
                  <input
                    required
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 8 chars, upper, lower & number"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Organization Type
                  </label>
                  <select
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    <option>Startup</option>
                    <option>Company / Enterprise</option>
                    <option>NGO / Non-profit</option>
                    <option>Educational Institution</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  About Organization *
                </label>
                <textarea
                  required
                  rows={3}
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  placeholder="Briefly describe what your organization does..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit for Verification"}
              </button>

              <p className="text-center text-xs text-slate-500">
                Already registered?{" "}
                <Link href="/organization/login" className="font-semibold text-blue-600 hover:underline">
                  Sign in here
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
