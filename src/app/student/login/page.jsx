"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, GraduationCap, KeyRound, Lock, Mail, User } from "lucide-react";
import GoogleSignInButton from "@/components/GoogleSignInButton";
import AccountNotFoundModal, { isAccountNotFoundError } from "@/components/AccountNotFoundModal";
import { authApi, validatePasswordStrength } from "@/lib/api";
import {
  isEmailAlreadyRegisteredError,
  loginOrPromptOtp,
  resolveDashboardRoute,
} from "@/lib/authFlows";
import { useAuthRedirect } from "@/lib/useAuthRedirect";

export default function StudentLoginPage() {
  const router = useRouter();
  useAuthRedirect();
  // login | signup | forgot | otp
  const [authMode, setAuthMode] = useState("login");
  const [otpPurpose, setOtpPurpose] = useState("signup"); // signup | forgot
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const handleGoogleCredential = async (idToken) => {
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const res = await authApi.googleLogin({ idToken, role: "student" });
      router.push(resolveDashboardRoute(res?.data?.user, "student"));
    } catch (err) {
      setError(err?.message || "Google Sign-In failed. Please try again.");
    } finally {
      setLoading(false);
    }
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
          fallbackRole: "student",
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
        await authApi.registerStudent({
          fullName: name.trim(),
          email: email.trim(),
          password,
          role: "student",
        });
        setOtpPurpose("signup");
        setOtp("");
        setInfo("Account created! Please check your email for the 6-digit verification OTP.");
        setAuthMode("otp");
      } catch (err) {
        if (isEmailAlreadyRegisteredError(err)) {
          try {
            const result = await loginOrPromptOtp({
              email,
              password,
              fallbackRole: "student",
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
        setError(err?.message || "Registration failed. Please try again.");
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
        setInfo("If an account exists for this email, a 6-digit reset OTP has been sent.");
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
        setError("Please enter the 6-digit OTP sent to your email.");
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
          try {
            await authApi.login({ email: email.trim(), password });
            router.push("/dashboard/student");
            return;
          } catch (loginErr) {
            setInfo(
              `Email verified! ${loginErr?.message || "You can sign in once your account is approved."}`
            );
            setAuthMode("login");
            return;
          }
        }

        setInfo("Email verified successfully! Please sign in to continue.");
        setAuthMode("login");
      } catch (err) {
        setError(err?.message || "OTP verification failed. Please check the code and retry.");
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
            <GraduationCap className="h-3.5 w-3.5" /> Student Portal
          </span>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
            {authMode === "otp"
              ? "Verify Your Email"
              : authMode === "forgot"
              ? "Reset Student Password"
              : authMode === "signup"
              ? "Create Student Account"
              : "Welcome Back, Student"}
          </h1>
          <p className="mt-1.5 text-xs text-slate-600">
            {authMode === "otp"
              ? `Enter the 6-digit OTP sent to ${email || "your email"}`
              : "Discover verified internships and track your applications"}
          </p>
        </div>

        {(authMode === "login" || authMode === "signup") && (
          <>
            <GoogleSignInButton
              disabled={loading}
              onCredential={handleGoogleCredential}
              onError={(msg) => setError(msg)}
            />

            <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-wider text-slate-400">
              <span className="h-px flex-1 bg-slate-200" />
              or with email
              <span className="h-px flex-1 bg-slate-200" />
            </div>
          </>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {authMode === "signup" && (
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Full Name
              </label>
              <div className="relative mt-1.5">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {authMode !== "otp" && (
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Email address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@college.edu"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-base sm:text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {(authMode === "login" || authMode === "signup") && (
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-slate-700">
                  Password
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
                ? "Send OTP to Email"
                : authMode === "signup"
                ? "Create Account"
                : "Sign In"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-2 border-t border-slate-200 pt-5 text-xs text-slate-600">
          {authMode === "login" ? (
            <p>
              New student?{" "}
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setError("");
                }}
                className="font-semibold text-blue-600 hover:underline"
              >
                Create an account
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
            Hiring talent?{" "}
            <Link
              href="/organization/login"
              className="font-medium text-slate-700 underline hover:text-slate-900"
            >
              Go to Organization Portal
            </Link>
          </p>
        </div>
      </div>

      <AccountNotFoundModal
        open={showRegisterModal}
        email={email.trim()}
        title="Account Not Found"
        ctaLabel="Create Student Account"
        description={
          <>
            No student account is registered yet for{" "}
            <span className="font-semibold text-slate-900">{email.trim() || "this email"}</span>.
            Create your account first, verify your email OTP, and then sign in.
          </>
        }
        onConfirm={() => {
          setShowRegisterModal(false);
          setAuthMode("signup");
          setError("");
          setInfo("Please enter your full name to create your student account.");
        }}
        onClose={() => setShowRegisterModal(false)}
      />
    </div>
  );
}
