"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  authApi,
  clearCachedSession,
  getAccessToken,
  getCachedSession,
  getRefreshToken,
} from "@/lib/api";

/**
 * Redirects already-authenticated users from login pages directly to their dashboard.
 */
export function useAuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    const cached = getCachedSession();
    const hasCreds = Boolean(cached?.user || getAccessToken() || getRefreshToken());
    if (!hasCreds) return;

    let cancelled = false;
    authApi
      .me()
      .then((res) => {
        if (cancelled) return;
        const role = res?.data?.user?.role;
        if (role === "organization") {
          router.replace("/dashboard/organization");
        } else if (role === "student") {
          router.replace("/dashboard/student");
        }
      })
      .catch((err) => {
        if (!cancelled && (err?.status === 401 || err?.status === 403)) {
          clearCachedSession();
        }
      });

    return () => {
      cancelled = true;
    };
  }, [router]);
}
