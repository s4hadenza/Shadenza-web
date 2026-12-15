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
  User,
} from "lucide-react";
import GoogleIcon from "@/components/GoogleIcon";
import AccountNotFoundModal, { isAccountNotFoundError } from "@/components/AccountNotFoundModal";
import { authApi, organizationApi, validatePasswordStrength } from "@/lib/api";
import { isEmailAlreadyRegisteredError, loginOrPromptOtp } from "@/lib/authFlows";
import { useAuthRedirect } from "@/lib/useAuthRedirect";

export default function OrganizationLoginPage() {
  const router = useRouter();
  useAuthRedirect();
  // login | signup | forgot | otp
  const [authMode, setAuthMode] = useState("login");
  const [otpPurpose, setOtpPurpose] = useState("signup");
  const [fullName, setFullName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [password, setPassword] = useState("");
  const [docName, setDocName] = useState("");
  const [docFile, setDocFile] = useState(null);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const handleGoogleLogin = () => {
    setError(
      "Google Sign-In requires Google OAuth Client ID setup. Please sign in with your work email and password below."
    );
  };

  const handleResendOtp = async () => {
    if (!email.trim() || loading) return;
    setError("");
    setInfo("");
    setLoading(true);
    try {
      if (otpPurpose === "forgot") {
        await authApi.forgotPassword({ email: email.trim() });
      } else {
        await authApi.resendOtp({ email: email.trim() });
      }
      setInfo(`A fresh 6-digit OTP has been sent to ${email.trim()}.`);
    } catch (err) {
      setError(err?.message || "Could not resend OTP right now.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (authMode === "login") {
      setLoading(true);
      try {
        const result = await loginOrPromptOtp({
          email,
          password,
          fallbackRole: "organization",
        });
        if (result.outcome === "needs_otp") {
          setOtpPurpose("signup");
          setOtp("");
          setInfo(result.infoMessage);
          setAuthMode("otp");
          return;
        }
        router.push(result.redirectTo);
      } catch (err) {
        if (isAccountNotFoundError(err)) {
          setShowRegisterModal(true);
        } else {
          setError(err?.message || "Unable to sign in. Please check your credentials.");
        }
      } finally {
        setLoading(false);
      }
      return;
    }

    if (authMode === "signup") {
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
        setOtpPurpose("signup");
        setOtp("");
        setInfo("Organization submitted! Check your work email for the 6-digit verification OTP.");
        setAuthMode("otp");
      } catch (err) {
        if (isEmailAlreadyRegisteredError(err)) {
          try {
            const result = await loginOrPromptOtp({
              email,
              password,
              fallbackRole: "organization",
            });
            if (result.outcome === "needs_otp") {
              setOtpPurpose("signup");
              setOtp("");
              setInfo(result.infoMessage);
              setAuthMode("otp");
              return;
            }
            router.push(result.redirectTo);
            return;
          } catch (loginErr) {
            setAuthMode("login");
            setError(
              loginErr?.status === 401
                ? "This email is already registered, but the password didn't match. Please sign in or reset your password."
                : loginErr?.message || "This email is already registered. Please sign in."
            );
            return;
          }
        }
        setError(err?.message || "Organization registration failed.");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (authMode === "forgot") {
      setLoading(true);
      try {
        await authApi.forgotPassword({ email: email.trim() });
        setOtpPurpose("forgot");
        setOtp("");
        setInfo("If an account exists for this work email, a 6-digit reset OTP has been sent.");
        setAuthMode("otp");
      } catch (err) {
        setError(err?.message || "Could not process forgot password request.");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (authMode === "otp") {
      if (otp.trim().length !== 6) {
        setError("Please enter the 6-digit OTP sent to your work email.");
        return;
      }
      setLoading(true);
      try {
        if (otpPurpose === "forgot") {
          const res = await authApi.verifyResetOtp({
            email: email.trim(),
            otp: otp.trim(),
          });
          const resetToken = res?.data?.resetToken;
          if (typeof window !== "undefined" && resetToken) {
            window.sessionStorage.setItem(
              "shadenza_reset_ctx",
              JSON.stringify({ resetToken, email: email.trim() })
            );
          }
          router.push(`/reset-password?token=${encodeURIComponent(resetToken || "")}`);
          return;
        }

        await authApi.verifyEmail({ email: email.trim(), otp: otp.trim() });

        if (password) {
          await authApi.login({ email: email.trim(), password });
          if (docFile) {
            try {
              await organizationApi.uploadVerificationDoc(docFile);
            } catch {
              // Organization can still access dashboard and re-upload doc if needed
            }
          }
          router.push("/dashboard/organization");
          return;
        }

        setInfo("Work email verified! Please sign in to access your Organization Dashboard.");
        setAuthMode("login");
      } catch (err) {
        setError(err?.message || "OTP verification failed. Please retry.");
      } finally {
        setLoading(false);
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
                  Your Full Name *
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Priya Mehta"
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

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
              {authMode === "signup" && (
                <p className="mt-1 text-[11px] text-slate-500">
                  Min 8 characters with uppercase, lowercase, and a number.
                </p>
              )}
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
                  onChange={(e) => {
                    const selected = e.target.files?.[0] || null;
                    setDocFile(selected);
                    setDocName(selected?.name || "");
                  }}
                  className="hidden"
                />
              </label>
            </div>
          )}

          {authMode === "otp" && (
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-slate-700">
                  6-Digit OTP Code
                </label>
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleResendOtp}
                  className="text-xs font-medium text-blue-600 hover:underline disabled:opacity-50"
                >
                  Resend OTP
                </button>
              </div>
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

          {info && (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
              {info}
            </p>
          )}

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>
              {loading
                ? "Please wait..."
                : authMode === "otp"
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

      <AccountNotFoundModal
        open={showRegisterModal}
        email={email.trim()}
        title="Organization Account Not Found"
        ctaLabel="Register Organization"
        description={
          <>
            No organization account is registered yet for{" "}
            <span className="font-semibold text-slate-900">{email.trim() || "this email"}</span>.
            Please register your organization first and complete email verification.
          </>
        }
        onConfirm={() => {
          setShowRegisterModal(false);
          setAuthMode("signup");
          setError("");
          setInfo("Fill in your full name and organization details below to register.");
        }}
        onClose={() => setShowRegisterModal(false)}
      />
    </div>
  );
}
