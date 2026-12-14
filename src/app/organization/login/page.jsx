"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Globe,
  KeyRound,
  Lock,
  Mail,
  Upload,
} from "lucide-react";
import GoogleIcon from "@/components/GoogleIcon";

export default function OrganizationLoginPage() {
  const router = useRouter();
  // login | signup | forgot | otp
  const [authMode, setAuthMode] = useState("login");
  const [otpPurpose, setOtpPurpose] = useState("signup");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [password, setPassword] = useState("");
  const [docName, setDocName] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const completeOrgLogin = () => {
    const demoUser = {
      role: "organization",
      name: orgName || "NovaTech Labs",
      email: email || "hr@novatech.com",
    };
    if (typeof window !== "undefined") {
      localStorage.setItem("shadenza_demo_user", JSON.stringify(demoUser));
    }
    router.push("/dashboard/organization");
  };

  const handleGoogleLogin = () => {
    // TODO(backend): Redirect to /api/auth/google?role=organization
    completeOrgLogin();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (authMode === "login") {
      // TODO(backend): POST /api/auth/login { email, password, role: "organization" }
      completeOrgLogin();
      return;
    }

    if (authMode === "signup") {
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      // TODO(backend): POST /api/auth/register { orgName, website, email, password, docName, role: "organization" }
      setOtpPurpose("signup");
      setAuthMode("otp");
      return;
    }

    if (authMode === "forgot") {
      // TODO(backend): POST /api/auth/forgot-password { email }
      setOtpPurpose("forgot");
      setAuthMode("otp");
      return;
    }

    if (authMode === "otp") {
      if (otp.trim().length !== 6) {
        setError("Please enter the 6-digit OTP sent to your work email.");
        return;
      }
      // TODO(backend): POST /api/auth/verify-otp { email, otp, purpose: otpPurpose }
      if (otpPurpose === "forgot") {
        router.push("/reset-password");
      } else {
        completeOrgLogin();
      }
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-[#F8FAFC] px-4 py-10 text-slate-900 sm:py-14">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            <Building2 className="h-3.5 w-3.5" /> Organization Portal
          </span>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
            {authMode === "otp"
              ? "Verify Work Email"
              : authMode === "forgot"
              ? "Reset Organization Password"
              : authMode === "signup"
              ? "Register Your Organization"
              : "Organization Sign In"}
          </h1>
          <p className="mt-1.5 text-xs text-slate-600">
            {authMode === "otp"
              ? `Enter the 6-digit OTP sent to ${email || "your work email"}`
              : authMode === "signup"
              ? "Submit your organization for Admin verification"
              : "Post internships and shortlist emerging student talent"}
          </p>
        </div>

        {authMode === "login" && (
          <>
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50"
            >
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>

            <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-wider text-slate-400">
              <span className="h-px flex-1 bg-slate-200" />
              or with work email
              <span className="h-px flex-1 bg-slate-200" />
            </div>
          </>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {authMode === "signup" && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Organization Name *
                </label>
                <div className="relative mt-1.5">
                  <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="NovaTech Labs"
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Official Website / LinkedIn *
                </label>
                <div className="relative mt-1.5">
                  <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://novatech.com"
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {authMode !== "otp" && (
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Work Email *
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hr@organization.com"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {(authMode === "login" || authMode === "signup") && (
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-slate-700">
                  Password *
                </label>
                {authMode === "login" && (
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("forgot");
                      setError("");
                    }}
                    className="text-xs font-medium text-blue-600 hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {authMode === "signup" && (
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Verification Document{" "}
                <span className="text-slate-500">
                  (Optional — GST / MSME / Incorporation Proof)
                </span>
              </label>
              <label className="mt-1.5 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-4 py-3 text-xs text-slate-600 transition-colors hover:border-blue-500 hover:bg-blue-50/40">
                <span className="truncate">
                  {docName || "Upload PDF, JPG, or PNG (optional)"}
                </span>
                <Upload className="h-4 w-4 shrink-0 text-blue-600" />
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) =>
                    setDocName(e.target.files?.[0]?.name || "")
                  }
                  className="hidden"
                />
              </label>
            </div>
          )}

          {authMode === "otp" && (
            <div>
              <label className="block text-xs font-medium text-slate-700">
                6-Digit OTP Code
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-center text-base font-bold tracking-[0.4em] text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            <span>
              {authMode === "otp"
                ? "Verify OTP & Continue"
                : authMode === "forgot"
                ? "Send OTP to Work Email"
                : authMode === "signup"
                ? "Submit for Verification"
                : "Sign In"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-2 border-t border-slate-200 pt-5 text-xs text-slate-600">
          {authMode === "login" ? (
            <p>
              New organization?{" "}
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setError("");
                }}
                className="font-semibold text-blue-600 hover:underline"
              >
                Register your organization
              </button>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAuthMode("login");
                setError("");
              }}
              className="font-semibold text-blue-600 hover:underline"
            >
              Back to Sign In
            </button>
          )}
          <p className="text-[11px] text-slate-500">
            Looking for internships?{" "}
            <Link
              href="/student/login"
              className="font-medium text-slate-700 underline hover:text-slate-900"
            >
              Go to Student Portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
