"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { LOGIN_URL } from "@/lib/config";
import { createClient } from "@/lib/supabase/client";

type CredentialResponse = {
  credential?: string;
};

type PromptNotification = {
  isDismissedMoment: () => boolean;
  isSkippedMoment: () => boolean;
  isNotDisplayed: () => boolean;
};

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: CredentialResponse) => void;
            nonce: string;
            auto_select: boolean;
            cancel_on_tap_outside: boolean;
            use_fedcm_for_prompt: boolean;
            itp_support: boolean;
          }) => void;
          prompt: (listener?: (notification: PromptNotification) => void) => void;
          cancel: () => void;
        };
      };
    };
  }
}

const ERROR_COPY: Record<string, string> = {
  origin_mismatch: "Google sign-in is not allowed on this site.",
  invalid_client: "Google sign-in is not configured.",
  invalid_audience: "Google sign-in is not configured for this site.",
  nonce_mismatch: "Google sign-in expired. Please try again.",
  expired_token: "Google sign-in expired. Please try again.",
  handoff_failed: "Could not finish sign-in. Please use the login page.",
  server_config: "Google sign-in is currently unavailable.",
};

function submitHandoff(completeUrl: string, code: string, nextPath: string) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = completeUrl;
  form.style.display = "none";

  const codeInput = document.createElement("input");
  codeInput.type = "hidden";
  codeInput.name = "code";
  codeInput.value = code;

  const nextInput = document.createElement("input");
  nextInput.type = "hidden";
  nextInput.name = "next";
  nextInput.value = nextPath;

  form.append(codeInput, nextInput);
  document.body.appendChild(form);
  form.submit();
}

export default function GoogleOneTap() {
  const [scriptReady, setScriptReady] = useState(false);
  const [message, setMessage] = useState("");
  const [showFallback, setShowFallback] = useState(false);
  const startedRef = useRef(false);
  const processingRef = useRef(false);

  useEffect(() => {
    if (!scriptReady || startedRef.current) return;
    startedRef.current = true;

    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    const google = window.google;
    if (!clientId || !google) {
      setShowFallback(true);
      return;
    }

    let active = true;

    async function startOneTap() {
      try {
        const supabase = createClient();
        const { data } = await supabase.auth.getUser();
        if (!active || data.user) return;
      } catch {
        // The landing origin often has no Supabase session. Continue and let One Tap decide.
      }

      const nonceResponse = await fetch("/api/auth/google-one-tap/nonce", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!active) return;
      if (!nonceResponse.ok) {
        setShowFallback(true);
        setMessage(ERROR_COPY.server_config);
        return;
      }

      const nonceBody = (await nonceResponse.json()) as { hashedNonce?: string };
      if (!nonceBody.hashedNonce || !window.google) return;

      window.google.accounts.id.initialize({
        client_id: clientId!,
        nonce: nonceBody.hashedNonce,
        auto_select: false,
        cancel_on_tap_outside: true,
        use_fedcm_for_prompt: true,
        itp_support: true,
        callback: (response) => {
          void completeSignIn(response);
        },
      });

      window.google.accounts.id.prompt((notification) => {
        if (!active) return;
        if (notification.isDismissedMoment()) return;
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          setShowFallback(true);
        }
      });
    }

    async function completeSignIn(response: CredentialResponse) {
      if (!active || processingRef.current) return;
      if (!response.credential) {
        setShowFallback(true);
        setMessage("Google sign-in failed. Please use the login page.");
        return;
      }

      processingRef.current = true;
      setMessage("");

      try {
        const handoff = await fetch("/api/auth/google-one-tap", {
          method: "POST",
          credentials: "same-origin",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ credential: response.credential }),
        });
        const payload = (await handoff.json().catch(() => null)) as
          | { completeUrl?: string; code?: string; nextPath?: string; error?: string }
          | null;

        if (!handoff.ok || !payload?.completeUrl || !payload.code) {
          const code = payload?.error ?? "handoff_failed";
          if (process.env.NODE_ENV !== "production") {
            console.error("Google One Tap failed:", code);
          }
          setShowFallback(true);
          setMessage(ERROR_COPY[code] ?? "Google sign-in failed. Please use the login page.");
          processingRef.current = false;
          return;
        }

        submitHandoff(payload.completeUrl, payload.code, payload.nextPath || "/");
      } catch {
        if (process.env.NODE_ENV !== "production") {
          console.error("Google One Tap network error.");
        }
        setShowFallback(true);
        setMessage("Google sign-in failed. Please use the login page.");
        processingRef.current = false;
      }
    }

    startOneTap().catch(() => {
      if (!active) return;
      setShowFallback(true);
      setMessage("Google sign-in is currently unavailable.");
    });

    return () => {
      active = false;
      window.google?.accounts.id.cancel();
    };
  }, [scriptReady]);

  return (
    <>
      <Script
        id="google-identity-services"
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />

      {(message || showFallback) && LOGIN_URL ? (
        <div className="fixed right-4 bottom-20 z-[1200] max-w-xs rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700 shadow-lg md:bottom-4">
          {message ? (
            <p role="alert" className="mb-2 text-red-600">
              {message}
            </p>
          ) : null}
          <a href={LOGIN_URL} className="font-semibold text-[#5B5DFE] underline">
            Continue to login
          </a>
        </div>
      ) : null}
    </>
  );
}
