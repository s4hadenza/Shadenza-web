"use client";

import { useEffect, useRef, useState } from "react";
import GoogleIcon from "@/components/GoogleIcon";

const GOOGLE_CLIENT_ID = (
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
  "997487159378-jbshr87mdgn02q43440fkok8sal8hfq2.apps.googleusercontent.com"
).trim();

const GSI_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

let gsiLoadPromise = null;

function loadGoogleIdentityScript() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser environment required"));
  }
  if (window.google?.accounts?.oauth2) {
    return Promise.resolve(window.google);
  }
  if (gsiLoadPromise) return gsiLoadPromise;

  gsiLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GSI_SCRIPT_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(window.google), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Google script")), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.src = GSI_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google?.accounts?.oauth2) {
        resolve(window.google);
      } else {
        gsiLoadPromise = null;
        reject(new Error("Google Identity Services unavailable"));
      }
    };
    script.onerror = () => {
      gsiLoadPromise = null;
      reject(new Error("Could not load Google Sign-In script"));
    };
    document.head.appendChild(script);
  });

  return gsiLoadPromise;
}

export default function GoogleSignInButton({
  onCredential,
  onError,
  disabled = false,
  label = "Continue with Google",
}) {
  const tokenClientRef = useRef(null);
  const onCredentialRef = useRef(onCredential);
  const onErrorRef = useRef(onError);
  const [openingPopup, setOpeningPopup] = useState(false);

  useEffect(() => {
    onCredentialRef.current = onCredential;
  }, [onCredential]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const initTokenClient = async () => {
    const google = await loadGoogleIdentityScript();
    if (!google?.accounts?.oauth2) {
      throw new Error("Google OAuth2 client is unavailable.");
    }
    if (!tokenClientRef.current) {
      tokenClientRef.current = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: "openid email profile",
        callback: (response) => {
          setOpeningPopup(false);
          if (response?.access_token) {
            onCredentialRef.current?.({ accessToken: response.access_token });
            return;
          }
          if (response?.error === "popup_closed_by_user" || response?.error === "access_denied") {
            return;
          }
          onErrorRef.current?.(
            response?.error_description || "Google Sign-In did not return a valid session."
          );
        },
        error_callback: (err) => {
          setOpeningPopup(false);
          if (err?.type === "popup_closed") return;
          onErrorRef.current?.(
            err?.type === "popup_failed_to_open"
              ? "Popup was blocked by browser. Please allow popups and try again."
              : "Could not complete Google Sign-In. Please try again."
          );
        },
      });
    }
    return tokenClientRef.current;
  };

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    loadGoogleIdentityScript().catch(() => {});
  }, []);

  const handleClick = async () => {
    if (disabled || openingPopup) return;
    if (!GOOGLE_CLIENT_ID) {
      onErrorRef.current?.(
        "Google Sign-In is not configured. Please sign in with your email and password below."
      );
      return;
    }

    setOpeningPopup(true);
    try {
      const client = await initTokenClient();
      client.requestAccessToken({ prompt: "select_account" });
    } catch (err) {
      setOpeningPopup(false);
      onErrorRef.current?.(
        err?.message ||
          "Could not load Google Sign-In. Please check your connection or sign in with email and password below."
      );
    }
  };

  return (
    <button
      type="button"
      disabled={disabled || openingPopup}
      onClick={handleClick}
      className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 disabled:opacity-60"
    >
      <GoogleIcon />
      <span>{openingPopup ? "Connecting to Google..." : label}</span>
    </button>
  );
}
