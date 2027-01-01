import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, LogOut, ShieldCheck } from "lucide-react";
import Link from "@/lib/next-compat";
import { authClient, getBearerToken, signOut } from "@/lib/auth/client";
import { hasGateSessionMarker } from "@/lib/auth/gate-session-marker";
import { post, request } from "@/lib/academy/types";
import { withPreviewPrefix } from "@/lib/preview-path-prefix";
import { useSyncExternalStore } from "react";

const BLOCKED = new Set(["password", "password1", "password123", "12345678", "123456789", "qwerty123", "fleshsesh", "academy123", "letmein1"]);

function safeNext() {
  if (typeof window === "undefined") return null;
  const next = new URLSearchParams(window.location.search).get("next");
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.includes("://")) return null;
  if (next.startsWith("/api") || next.startsWith("/login") || next.startsWith("/signup") || next.startsWith("/sign-")) return null;
  return next;
}

function isOnboarding(path: string) {
  return path === "/onboarding" || path.startsWith("/onboarding?") || path.startsWith("/onboarding/");
}

function learnerName(email: string) {
  const local = email.split("@")[0] ?? "";
  const words = local
    .replace(/\d+/g, " ")
    .split(/[^A-Za-z\u00C0-\u024F]+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
  const name = words.join(" ").slice(0, 80).trim();
  return name || "Learner";
}

function storeSessionToken(token: string | null) {
  try {
    if (token) sessionStorage.setItem("grok-auth.bearer-token", token);
    else sessionStorage.removeItem("grok-auth.bearer-token");
  } catch {
    /* private mode */
  }
}

function signupPasswordProblem(password: string, email: string) {
  if (password.length < 8 || password.length > 128) return "Use at least 8 characters.";
  if (password.toLowerCase() === email.toLowerCase() || BLOCKED.has(password.toLowerCase())) return "Choose a password that isn’t easy to guess.";
  return "";
}

function authFailure(mode: "login" | "signup", error: { message?: string | null; code?: string | null }) {
  const code = String(error.code || "");
  const message = String(error.message || "");
  if (code.includes("USER_ALREADY_EXISTS") || /already exists/i.test(message)) {
    return { message: "You already have an account.", duplicate: true };
  }
  if (code === "INVALID_EMAIL_OR_PASSWORD" || /invalid email or password/i.test(message)) {
    return { message: "That email or password didn’t match.", duplicate: false };
  }
  return {
    message: message || (mode === "signup" ? "That account could not be created. Please try again." : "Sign-in didn’t finish. Please try again."),
    duplicate: false,
  };
}

function openPath(href: string) {
  window.location.assign(withPreviewPrefix(href));
}

export function SecureAccountForm({ mode }: { mode: "login" | "signup" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [duplicate, setDuplicate] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get("email");
    if (preset?.trim()) setEmail(preset.trim());
  }, []);

  const providerNext = (() => {
    const next = safeNext();
    if (mode === "signup") return next && !isOnboarding(next) ? next : "/onboarding";
    return next && !isOnboarding(next) ? next : "/dashboard";
  })();

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    const trimmed = email.trim().toLowerCase();
    setDuplicate(false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    if (mode === "signup") {
      const weak = signupPasswordProblem(password, trimmed);
      if (weak) {
        setError(weak);
        return;
      }
    } else if (!password) {
      setError("Enter your password.");
      return;
    }
    setBusy(true);
    setError("");
    let signedToken: string | null = null;
    const fetchOptions = {
      onSuccess(ctx: { response: Response }) {
        signedToken = ctx.response.headers.get("set-auth-token");
      },
    };
    try {
      const result = mode === "signup"
        ? await authClient.signUp.email({ email: trimmed, password, name: learnerName(trimmed), callbackURL: "/learn/orientation", fetchOptions })
        : await authClient.signIn.email({ email: trimmed, password, callbackURL: providerNext, fetchOptions });
      if (result.error) {
        const failure = authFailure(mode, result.error);
        setDuplicate(failure.duplicate);
        setError(failure.message);
        return;
      }
      const bodyToken = (result.data as { token?: string | null } | null)?.token;
      const sessionToken = signedToken || (bodyToken && !bodyToken.includes(" ") ? bodyToken : null);
      storeSessionToken(sessionToken);
      try { await authClient.getSession(); } catch { /* the next page reads the session */ }
      if (mode === "signup") {
        const displayName = learnerName(trimmed);
        let profileReady = false;
        try {
          await post("/api/profile", { displayName, adultConfirmed: true, educationAcknowledged: true, weeklyGoal: 3, company: "solo" });
          profileReady = true;
        } catch {
          profileReady = false;
        }
        if (profileReady) {
          try { sessionStorage.setItem("fsa:adult:v1", "yes"); } catch { /* optional */ }
        }
        const next = safeNext();
        openPath(!profileReady ? "/onboarding" : !next || isOnboarding(next) ? "/learn/orientation" : next);
        return;
      }
      let profileReady = false;
      try {
        const me = await request<{ profile: unknown }>("/api/me");
        profileReady = Boolean(me?.profile);
      } catch { /* onboarding sends an existing profile home */ }
      const next = safeNext();
      openPath(next && !isOnboarding(next) ? next : profileReady ? "/dashboard" : "/onboarding");
    } catch {
      setError(mode === "signup" ? "The account could not be created. Please try again." : "Sign-in didn’t finish. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="secure-account">
      <div className="field">
        <label htmlFor="academy-email">Email</label>
        <input id="academy-email" value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" inputMode="email" required />
      </div>
      <div className="field">
        <label htmlFor="academy-password">Password</label>
        <span className="password-field">
          <input
            id="academy-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type={showPassword ? "text" : "password"}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            aria-describedby="password-hint"
            required
          />
          <button type="button" className="password-toggle" aria-pressed={showPassword} onClick={() => setShowPassword((shown) => !shown)}>
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            {showPassword ? "Hide" : "Show"}
          </button>
        </span>
        <small id="password-hint">{mode === "signup" ? "At least 8 characters. Your name can wait until Account." : "The password for this Academy account."}</small>
      </div>
      {error && (
        <p className="notice error" role="alert">
          {error}
          {duplicate && (
            <>
              {" "}
              <Link href={`/login?email=${encodeURIComponent(email.trim().toLowerCase())}`}>Sign in instead</Link>
            </>
          )}
        </p>
      )}
      <button className="button primary full" type="submit" disabled={busy}>
        <ShieldCheck size={18} />
        {busy ? (mode === "signup" ? "Creating your account…" : "Signing you in…") : mode === "login" ? "Sign in" : "Create my beta account"}
        <ArrowRight size={17} />
      </button>
    </form>
  );
}

function subscribeCookie() {
  return () => {};
}

export function PasswordChange() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextPassword, setNextPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    const weak = signupPasswordProblem(nextPassword, "");
    if (weak) {
      setError(weak);
      return;
    }
    if (nextPassword === currentPassword) {
      setError("Choose a different password.");
      return;
    }
    setBusy(true);
    setError("");
    setDone("");
    try {
      const headers = new Headers({ "content-type": "application/json" });
      const token = getBearerToken();
      if (token) headers.set("authorization", `Bearer ${token}`);
      const response = await fetch(withPreviewPrefix("/api/auth/change-password"), {
        method: "POST",
        headers,
        credentials: "include",
        body: JSON.stringify({ currentPassword, newPassword: nextPassword, revokeOtherSessions: true }),
      });
      const payload = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) {
        setError(payload?.message || "That password could not be changed.");
        return;
      }
      setCurrentPassword("");
      setNextPassword("");
      setDone("Password updated. Use it the next time you sign in.");
    } catch {
      setError("That password could not be changed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel account-panel" onSubmit={submit}>
      <span className="eyebrow">SIGN-IN PASSWORD</span>
      <h3>Change your password.</h3>
      <p>Academy accounts use an email and a password. This does not change your learner name.</p>
      <label className="field">Current password<input value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} type="password" autoComplete="current-password" required /></label>
      <label className="field">New password<input value={nextPassword} onChange={(event) => setNextPassword(event.target.value)} type="password" autoComplete="new-password" minLength={8} required /></label>
      {error && <p className="notice error" role="alert">{error}</p>}
      {done && <p className="notice" role="status">{done}</p>}
      <button className="button outline" type="submit" disabled={busy}>{busy ? "Updating…" : "Update password"}</button>
    </form>
  );
}

export function AcademySignOut() {
  const gate = useSyncExternalStore(subscribeCookie, hasGateSessionMarker, () => false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (gate) return <p className="small-text">You’re signed in with your Grok account for this visit.</p>;
  return (
    <div>
      <button
        className="button outline"
        type="button"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          setError("");
          void signOut("/login")
            .catch(() => { setBusy(false); setError("Sign-out didn’t finish. Please try again."); });
        }}
      >
        <LogOut size={16} />
        {busy ? "Signing out…" : "Sign out"}
      </button>
      {error && <p className="small-text" role="alert">{error}</p>}
    </div>
  );
}

export function LeaveSession({ signedIn }: { signedIn: boolean }) {
  if (!signedIn) {
    return (
      <section className="page-section">
        <span className="eyebrow">YOUR ACCOUNT</span>
        <h1>You’re not signed in.</h1>
        <p>Sign in to return to your lessons. Nothing was removed.</p>
        <Link href="/login" className="button primary">Log in<ArrowRight size={16} /></Link>
      </section>
    );
  }
  return (
    <section className="page-section">
      <span className="eyebrow">YOUR ACCOUNT</span>
      <h1>Leave this session?</h1>
      <p>Signing out keeps your lessons and progress. You can sign in again whenever you like.</p>
      <div className="secure-providers">
        <AcademySignOut />
        <Link href="/" className="button outline">Stay in the Academy</Link>
      </div>
    </section>
  );
}
