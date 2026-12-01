"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
} from "react-icons/fi";

interface LoginFormProps {
  hasAdmin: boolean;
}

export default function LoginForm({ hasAdmin }: LoginFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    if (!hasAdmin && password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      setLoading(false);
      return;
    }

    const endpoint = hasAdmin ? "/api/admin/login" : "/api/admin/setup";
    const payload = hasAdmin ? { email, password } : { name, email, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(data.message || "Authentication failed.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMsg && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
        >
          {errorMsg}
        </p>
      )}

      {!hasAdmin && (
        <div>
          <label
            htmlFor="admin-name"
            className="block text-xs font-bold text-brand-navy"
          >
            Admin Full Name
          </label>
          <div className="relative mt-1.5">
            <FiUser
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              id="admin-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-neutral-900 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20"
            />
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="admin-email"
          className="block text-xs font-bold text-brand-navy"
        >
          Admin Email
        </label>
        <div className="relative mt-1.5">
          <FiMail
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            id="admin-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@24housekeeping.com"
            className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-neutral-900 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-xs font-bold text-brand-navy"
        >
          Password
        </label>
        <div className="relative mt-1.5">
          <FiLock
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            id="admin-password"
            type={showPassword ? "text" : "password"}
            autoComplete={hasAdmin ? "current-password" : "new-password"}
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={
              hasAdmin ? "Enter your password" : "Create strong password (min 8 chars)"
            }
            className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-10 text-sm text-neutral-900 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-brand-navy cursor-pointer"
          >
            {showPassword ? (
              <FiEyeOff className="h-4 w-4" />
            ) : (
              <FiEye className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {!hasAdmin && (
        <div>
          <label
            htmlFor="admin-confirm-password"
            className="block text-xs font-bold text-brand-navy"
          >
            Confirm Password
          </label>
          <div className="relative mt-1.5">
            <FiLock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              id="admin-confirm-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-neutral-900 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20"
            />
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary py-3 text-sm font-bold text-white shadow-sm hover:bg-brand-dark disabled:opacity-60 transition-colors cursor-pointer"
      >
        <span>
          {loading
            ? hasAdmin
              ? "Signing in..."
              : "Creating Admin..."
            : hasAdmin
            ? "Sign In to Admin Panel"
            : "Create Master Admin & Continue"}
        </span>
        {!loading && <FiArrowRight className="h-4 w-4" aria-hidden="true" />}
      </button>
    </form>
  );
}