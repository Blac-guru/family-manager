"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, Eye, EyeOff, LogIn } from "lucide-react";
import { authenticateUser, isUserAuthenticated } from "@/lib/services/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Check if already authenticated
    if (isUserAuthenticated()) {
      router.push("/member");
    } else {
      setIsInitializing(false);
    }
  }, [router]);

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-background/80 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-accent rounded-full animate-pulse mx-auto mb-4" />
          <p className="text-foreground/60">Loading...</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authenticateUser(email, password);

      if (result.success) {
        // Small delay to show success state
        await new Promise((resolve) => setTimeout(resolve, 300));
        router.push("/member");
      } else {
        setError(result.error || "Authentication failed. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const testCredentials = [
    {
      name: "James Thompson",
      email: "james.thompson@example.com",
      password: "family123",
    },
    {
      name: "Sophia Patel",
      email: "sophia.patel@example.com",
      password: "family123",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1B2B] via-[#14263A] to-[#1C2F44]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,197,138,0.18),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(133,165,191,0.2),transparent_60%)]" />
      </div>

      <div className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F5C58A]">
            Member Access
          </p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Welcome back to your family portal.
          </h1>
          <p className="max-w-xl text-base text-white/80 sm:text-lg">
            Sign in to manage member profiles, review updates, and stay aligned
            across every branch.
          </p>
          <div className="grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              "Verified member access",
              "Secure branch updates",
              "Shared family records",
              "Real-time announcements",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white/80 backdrop-blur"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/about"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View Family Charter
            </Link>
            <Link
              href="/"
              className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition-colors hover:bg-white/20"
            >
              Back to home
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="rounded-[28px] border border-white/10 bg-[#F2E8DD]/90 p-8 text-[#0B1B2B] shadow-2xl backdrop-blur-sm">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="text-4xl">👪</div>
              </div>
              <h2 className="text-2xl font-semibold">Member Portal</h2>
              <p className="mt-2 text-sm text-[#3C4A59]">
                Access your family member portal
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-[#0B1B2B]"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  disabled={loading}
                  className="w-full rounded-lg border border-[#E7DCCF] bg-white/90 px-4 py-2.5 text-[#0B1B2B] placeholder-[#0B1B2B]/40 focus:outline-none focus:ring-2 focus:ring-[#F5C58A] focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-[#0B1B2B]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    disabled={loading}
                    className="w-full rounded-lg border border-[#E7DCCF] bg-white/90 px-4 py-2.5 text-[#0B1B2B] placeholder-[#0B1B2B]/40 focus:outline-none focus:ring-2 focus:ring-[#F5C58A] focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3C4A59] hover:text-[#0B1B2B] transition-colors disabled:opacity-50"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="rounded-lg border border-[#B85A4E]/40 bg-[#FCEAE5] p-3 flex items-start gap-3"
                >
                  <AlertCircle
                    size={18}
                    className="text-[#B85A4E] mt-0.5 flex-shrink-0"
                  />
                  <p className="text-sm text-[#B85A4E]">{error}</p>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={loading || !email || !password}
                className="w-full rounded-lg bg-[#0B1B2B] py-2.5 font-medium text-white shadow-lg shadow-[#0B1B2B]/30 transition-transform hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <LogIn size={18} />
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="rounded-2xl border border-white/10 bg-white/10 p-6 text-white/80 backdrop-blur"
          >
            <p className="text-sm font-medium text-white">
              🧪 Test Credentials
            </p>
            <div className="mt-3 space-y-3">
              {testCredentials.map((cred) => (
                <div key={cred.email} className="space-y-1">
                  <p className="text-sm text-white/90 font-medium">
                    {cred.name}
                  </p>
                  <p className="text-xs text-white/60 break-all">
                    Email:{" "}
                    <code className="bg-white/10 px-1.5 py-0.5 rounded">
                      {cred.email}
                    </code>
                  </p>
                  <p className="text-xs text-white/60">
                    Password:{" "}
                    <code className="bg-white/10 px-1.5 py-0.5 rounded">
                      {cred.password}
                    </code>
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="text-center space-y-4">
            <p className="text-sm text-white/70">
              Not a member yet?{" "}
              <Link
                href="/apply"
                className="text-[#F5C58A] hover:text-[#F5C58A]/80 font-medium transition-colors"
              >
                Apply now
              </Link>
            </p>
            <Link
              href="/"
              className="inline-block text-sm text-white/60 hover:text-white transition-colors"
            >
              ← Back to home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
