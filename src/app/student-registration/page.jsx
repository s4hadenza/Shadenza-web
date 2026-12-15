"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authApi, studentApi, validatePasswordStrength } from "@/lib/api";
import { isEmailAlreadyRegisteredError, loginOrPromptOtp } from "@/lib/authFlows";

export default function StudentRegistrationPage() {
  const router = useRouter();
  const [step, setStep] = useState("form"); // form | otp | done
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [education, setEducation] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [location, setLocation] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [otp, setOtp] = useState("");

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
      await authApi.registerStudent({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        role: "student",
      });
      setStep("otp");
    } catch (err) {
      if (isEmailAlreadyRegisteredError(err)) {
        try {
          const result = await loginOrPromptOtp({
            email,
            password,
            fallbackRole: "student",
          });
          if (result.outcome === "needs_otp") {
            setStatusMessage(result.infoMessage);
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
      setError(err?.message || "Could not create student account.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    if (otp.trim().length !== 6) {
      setError("Please enter the 6-digit OTP sent to your email.");
      return;
    }

    setLoading(true);
    try {
      await authApi.verifyEmail({ email: email.trim(), otp: otp.trim() });

      try {
        await authApi.login({ email: email.trim(), password });
        const skills = skillsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        await studentApi
          .updateProfile({
            university: education.trim(),
            skills,
            location: location.trim(),
            resumeUrl: resumeUrl.trim() ? resumeUrl.trim() : null,
          })
          .catch(() => {});
        setStatusMessage(
          "Your email is verified and your student profile is ready. You can now browse and apply for internships."
        );
      } catch (loginErr) {
        setStatusMessage(
          `Your email is verified! ${
            loginErr?.message || "Your account is pending admin approval before you can sign in."
          }`
        );
      }

      setStep("done");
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
          FOR STUDENTS
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Student Registration
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Create your profile to browse and apply for verified internships.
        </p>

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:mt-8 sm:p-8">
          {step === "done" ? (
            <div className="py-8 text-center">
              <h2 className="text-xl font-bold text-slate-900">
                Account Verified!
              </h2>
              <p className="mt-2 text-sm text-slate-600">{statusMessage}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/internships"
                  className="inline-block rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                >
                  Browse Internships
                </Link>
                <Link
                  href="/student/login"
                  className="inline-block rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Student Sign In
                </Link>
              </div>
            </div>
          ) : step === "otp" ? (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                Verify Your Email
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
                  {loading ? "Verifying..." : "Verify OTP & Finish"}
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
                    Full Name *
                  </label>
                  <input
                    required
                    name="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Email *
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@college.edu"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Account Password *
                </label>
                <input
                  required
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 8 chars, uppercase, lowercase & number"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Education / College *
                </label>
                <input
                  required
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="e.g. B.Tech Computer Science, 3rd Year"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Skills (comma separated) *
                </label>
                <input
                  required
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="e.g. React, JavaScript, Figma, Python"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Bengaluru / Remote"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Resume / Portfolio URL
                  </label>
                  <input
                    type="url"
                    value={resumeUrl}
                    onChange={(e) => setResumeUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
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
                {loading ? "Creating Account..." : "Create Student Account"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
