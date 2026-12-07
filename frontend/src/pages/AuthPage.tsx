import { useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { BookOpen, Eye, EyeOff, GraduationCap, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AuthPage() {
  const { user, loading, login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">Loading AURA...</div>;
  }
  if (user) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (mode === "register" && password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(firstName, lastName, email, password);
      }
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to complete your request.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl md:grid-cols-2">
        <section className="hidden flex-col justify-between bg-sidebar p-10 text-sidebar-foreground md:flex">
          <div>
            <div className="flex size-12 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
              <BookOpen size={25} />
            </div>
            <h1 className="mt-7 text-3xl font-bold tracking-wide">AURA</h1>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
              Automated Unit-planning and Responsive Assessment
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-slate-200">
              <Sparkles size={18} className="text-violet-300" />
              AI-assisted instructional preparation
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-200">
              <GraduationCap size={18} className="text-violet-300" />
              Teacher-supervised assessment and classroom management
            </div>
            <p className="pt-8 text-xs text-slate-400">Your teaching workspace, in one place.</p>
          </div>
        </section>

        <section className="p-6 sm:p-10">
          <div className="mx-auto max-w-md">
            <div className="mb-8 md:hidden">
              <h1 className="text-2xl font-bold text-primary">AURA</h1>
              <p className="mt-1 text-xs text-muted-foreground">Your teaching workspace</p>
            </div>

            <p className="text-sm font-medium text-primary">TEACHER WORKSPACE</p>
            <h2 className="mt-2 text-2xl font-bold">
              {mode === "login" ? "Welcome back" : "Create your teacher account"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {mode === "login"
                ? "Sign in to continue to your AURA workspace."
                : "Register to start managing your classes with AURA."}
            </p>

            <div className="mt-7 grid grid-cols-2 rounded-lg bg-muted p-1">
              <button type="button" onClick={() => { setMode("login"); setError(""); }} className={`rounded-md px-3 py-2 text-sm font-medium transition ${mode === "login" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>Sign in</button>
              <button type="button" onClick={() => { setMode("register"); setError(""); }} className={`rounded-md px-3 py-2 text-sm font-medium transition ${mode === "register" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>Register</button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "register" && (
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-sm font-medium">First name
                    <input required value={firstName} onChange={(event) => setFirstName(event.target.value)} autoComplete="given-name" className="mt-1.5 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" placeholder="First name" />
                  </label>
                  <label className="block text-sm font-medium">Last name
                    <input required value={lastName} onChange={(event) => setLastName(event.target.value)} autoComplete="family-name" className="mt-1.5 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" placeholder="Last name" />
                  </label>
                </div>
              )}

              <label className="block text-sm font-medium">Email address
                <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className="mt-1.5 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" placeholder="you@example.com" />
              </label>

              <label className="block text-sm font-medium">Password
                <div className="relative mt-1.5">
                  <input required minLength={8} type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} className="w-full rounded-lg border bg-background px-3 py-2.5 pr-11 text-sm outline-none focus:border-primary" placeholder="At least 8 characters" />
                  <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </label>

              {mode === "register" && (
                <label className="block text-sm font-medium">Confirm password
                  <input required minLength={8} type={showPassword ? "text" : "password"} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" className="mt-1.5 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" placeholder="Re-enter your password" />
                </label>
              )}

              {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}

              <button disabled={submitting} type="submit" className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
              Teacher accounts only. Student registration will be handled through the class enrollment workflow.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
