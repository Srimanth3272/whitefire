"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowLeft, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center p-5 relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 30%, rgba(124, 80, 32, 0.25) 0%, rgba(7,6,5,0.98) 78%)",
        }}
      />

      <div className="relative w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex flex-col leading-none">
            <span className="font-serif text-4xl tracking-[0.18em] text-ivory">WHITEFIRE</span>
            <span className="mt-1 text-[10px] tracking-[0.42em] text-gold-400">ADMIN PORTAL</span>
          </Link>
          <p className="text-xs text-ivory-dim pt-2">
            Protected management console for products, pricing, blogs, and enquiries.
          </p>
        </div>

        <form onSubmit={submit} className="wf-card p-7 space-y-4 border-gold-400/25">
          <div className="flex items-center gap-2 text-gold-300 text-xs mb-1">
            <ShieldCheck className="h-4 w-4" />
            <span className="uppercase tracking-[0.18em] font-semibold text-[10px]">
              Server-Side RBAC Protected
            </span>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-3.5 py-2.5 text-xs text-red-200">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">
              Administrator Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@whitefire.net"
              className="wf-input"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-ivory-dim mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="wf-input"
            />
          </div>

          <button type="submit" disabled={loading} className="wf-btn-gold w-full py-3 text-sm mt-2">
            <Lock className="h-4 w-4" />
            {loading ? "Verifying..." : "Sign In Securely"}
          </button>

          <div className="rounded-xl border border-gold-400/15 bg-obsidian-950/70 p-3.5 text-[11px] text-ivory-dim space-y-1">
            <p className="text-gold-200 font-medium">Local Demo Seed Accounts (Change in production):</p>
            <p>Super Admin: <code className="text-ivory">admin@whitefire.net</code> / <code className="text-ivory">WhiteFire@2026!</code></p>
            <p>Editor: <code className="text-ivory">editor@whitefire.net</code> / <code className="text-ivory">Editor@2026!</code></p>
          </div>
        </form>

        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-ivory-muted hover:text-gold-200">
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
