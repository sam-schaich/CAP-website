
"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function LoginForm() {
  const supabase = createSupabaseBrowserClient();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function signInWithGoogle() {
    setLoading(true);
    setStatus(null);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: {
          access_type: "offline",
          prompt: "select_account",
        },
      },
    });

    if (error) {
      setStatus(error.message);
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 420 }}>
      <button
        onClick={signInWithGoogle}
        disabled={loading}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          width: "100%",
          padding: 12,
          border: "1px solid #ccc",
          borderRadius: 6,
          background: "white",
          color: "#333",
          fontSize: 16,
          fontWeight: 500,
          cursor: loading ? "wait" : "pointer",
        }}
      >
        {loading ? "Connecting..." : "Continue with Google"}
      </button>

      {status && (
        <p style={{ color: "red", marginTop: 12 }}>
          {status}
        </p>
      )}
    </div>
  );
}
