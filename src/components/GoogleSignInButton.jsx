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
  if (window.google?.accounts?.id) {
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
      if (window.google?.accounts?.id) {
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
  text = "continue_with",
}) {
  const containerRef = useRef(null);
  const onCredentialRef = useRef(onCredential);
  const onErrorRef = useRef(onError);
  const [scriptFailed, setScriptFailed] = useState(false);

  useEffect(() => {
    onCredentialRef.current = onCredential;
  }, [onCredential]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;

    let cancelled = false;
    loadGoogleIdentityScript()
      .then((google) => {
        if (cancelled || !containerRef.current || !google?.accounts?.id) return;

        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => {
            if (response?.credential) {
              onCredentialRef.current?.(response.credential);
            } else {
              onErrorRef.current?.("Google Sign-In did not return a valid credential.");
            }
          },
        });

        const targetWidth = Math.min(
          400,
          Math.max(240, containerRef.current.offsetWidth || 360)
        );
        containerRef.current.innerHTML = "";
        google.accounts.id.renderButton(containerRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text,
          shape: "rectangular",
          logo_alignment: "left",
          width: targetWidth,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setScriptFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [text]);

  if (!GOOGLE_CLIENT_ID || scriptFailed) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() =>
          onErrorRef.current?.(
            "Could not load Google Sign-In. Please check your connection or sign in with email and password below."
          )
        }
        className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 disabled:opacity-60"
      >
        <GoogleIcon />
        <span>Continue with Google</span>
      </button>
    );
  }

  return (
    <div
      className={`mt-6 flex min-h-[44px] w-full items-center justify-center transition-opacity ${
        disabled ? "pointer-events-none opacity-60" : ""
      }`}
    >
      <div ref={containerRef} className="flex w-full justify-center" />
    </div>
  );
}
