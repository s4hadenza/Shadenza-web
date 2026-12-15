import { authApi } from "@/lib/api";

export function isEmailAlreadyRegisteredError(err) {
  const msg = String(err?.message || "").toLowerCase();
  return err?.status === 409 || msg.includes("already registered");
}

export function isEmailNotVerifiedError(err) {
  const msg = String(err?.message || "").toLowerCase();
  return err?.status === 403 && msg.includes("verify your email");
}

export function resolveDashboardRoute(user, fallbackRole = "student") {
  const role = user?.role || fallbackRole;
  return role === "organization" ? "/dashboard/organization" : "/dashboard/student";
}

export async function tryResendVerificationOtp(email) {
  try {
    await authApi.resendOtp({ email: email.trim() });
    return {
      sent: true,
      message: `Your email is not verified yet. We sent a fresh 6-digit OTP to ${email.trim()}.`,
    };
  } catch (resendErr) {
    return {
      sent: false,
      message:
        resendErr?.message ||
        `Please enter the 6-digit verification OTP sent to ${email.trim()} (or click Resend OTP).`,
    };
  }
}

export async function loginOrPromptOtp({ email, password, fallbackRole = "student" }) {
  try {
    const res = await authApi.login({ email: email.trim(), password });
    return {
      outcome: "logged_in",
      redirectTo: resolveDashboardRoute(res?.data?.user, fallbackRole),
      res,
    };
  } catch (err) {
    if (isEmailNotVerifiedError(err)) {
      const otpNotice = await tryResendVerificationOtp(email);
      return {
        outcome: "needs_otp",
        infoMessage: otpNotice.message,
      };
    }
    throw err;
  }
}
