"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, BookOpenCheck, Sparkles, Eye, EyeOff } from "lucide-react";
import { Logo } from "@/components/Logo";

type Mode = "login" | "signup";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [role, setRole] = useState("STUDENT");
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const payload =
      mode === "signup"
        ? {
            name: form.get("name"),
            email: form.get("email"),
            password: form.get("password"),
            role,
          }
        : { email: form.get("email"), password: form.get("password") };

    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong");
        return;
      }
      router.push(data.redirect ?? "/dashboard/student");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen w-full">
      {/* Left panel — brand / decorative */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[40%] hero-gradient relative flex-col items-center justify-center p-12">
        <div className="geo-pattern" />
        <div className="orb orb-emerald absolute left-[10%] top-[30%] h-[300px] w-[300px] animate-float opacity-25" />
        <div className="orb orb-gold absolute right-[15%] bottom-[20%] h-[200px] w-[200px] animate-float-slow opacity-15" />

        <div className="relative text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 shadow-2xl">
            <BookOpenCheck className="h-10 w-10 text-white" />
          </div>
          <h2 className="mt-8 font-display text-3xl font-extrabold text-white">
            {mode === "login" ? "Welcome back" : "Join Noon"}
          </h2>
          <p className="mt-3 max-w-sm text-white/50">
            {mode === "login"
              ? "Continue your journey of faith, character, and good habits."
              : "Begin a structured journey in Islamic education and moral growth for your family."}
          </p>

          {/* Feature pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {["Live Classes", "Habit Tracking", "XP & Badges", "Certified Mentors"].map(
              (f) => (
                <span
                  key={f}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60 backdrop-blur-sm"
                >
                  {f}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center lg:justify-start">
            <Logo />
          </div>

          <div className="card">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h1 className="font-display text-xl font-extrabold text-brand-900">
                  {mode === "login" ? "Welcome back" : "Create your account"}
                </h1>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-400">
              {mode === "login"
                ? "Log in to continue your journey."
                : "Start learning with Noon today."}
            </p>

            {error && (
              <div
                role="alert"
                aria-live="assertive"
                className="mt-4 animate-slide-up rounded-xl bg-red-50 border border-red-100 px-4 py-2.5 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              {mode === "signup" && (
                <>
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-gray-600"
                    >
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      className="input"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <span
                      id="role-label"
                      className="mb-1.5 block text-sm font-medium text-gray-600"
                    >
                      I am a
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby="role-label"
                      className="grid grid-cols-3 gap-2"
                    >
                      {["STUDENT", "PARENT", "TEACHER"].map((r) => (
                        <button
                          key={r}
                          type="button"
                          role="radio"
                          aria-checked={role === r ? "true" : "false"}
                          onClick={() => setRole(r)}
                          className={`cursor-pointer rounded-xl border px-2 py-2.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-1 ${
                            role === r
                              ? "border-brand-500 bg-gradient-to-r from-brand-50 to-emerald-50 text-brand-700 shadow-sm shadow-brand-200/50"
                              : "border-brand-100 text-gray-500 hover:border-brand-200 hover:text-gray-700"
                          }`}
                        >
                          {r[0] + r.slice(1).toLowerCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-gray-600"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  className="input"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium text-gray-600"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    {...{ autoComplete: mode === "signup" ? "new-password" : "current-password" }}
                    className="input pr-11"
                    placeholder="••••••••"
                    minLength={mode === "signup" ? 8 : 1}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center text-gray-400 transition-colors hover:text-brand-600 focus:outline-none focus-visible:text-brand-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {mode === "signup" && (
                  <p className="mt-1.5 text-xs text-gray-400">
                    Use at least 8 characters.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
                disabled={loading}
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {mode === "login" ? "Log in" : "Create account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              {mode === "login" ? (
                <>
                  No account?{" "}
                  <Link
                    href="/signup"
                    className="font-semibold text-brand-600 hover:text-brand-700 transition-colors"
                  >
                    Sign up
                  </Link>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-brand-600 hover:text-brand-700 transition-colors"
                  >
                    Log in
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
