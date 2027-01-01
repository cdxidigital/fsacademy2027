import { useRouter, useRouterState } from "@tanstack/react-router";
import { useEffect, useSyncExternalStore } from "react";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { hasGateSessionMarker } from "@/lib/auth/gate-session-marker";
import { withPreviewPrefix } from "@/lib/preview-path-prefix";
import AcademyApp from "./app";
import { Loading } from "./ui";

const PAGES = new Set(["library", "pricing", "about", "login", "signup", "privacy", "terms", "support", "demo", "resources", "dashboard", "onboarding", "tutor", "progress", "account", "business", "together", "sign-out", "manage"]);
const DETAILS = new Set(["learn", "courses", "assessment"]);
const ALIASES = new Set(["sign-in", "signin-with-chatgpt", "sign-up", "signup-alias", "questions"]);

function known(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return true;
  const [head] = parts;
  if (DETAILS.has(head)) return parts.length === 2;
  return PAGES.has(head) && parts.length === 1;
}

export function AcademyShell() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const router = useRouter();
  const { user, isPending } = useCurrentUserState();
  const gateSession = useSyncExternalStore(() => () => {}, hasGateSessionMarker, () => false);
  const head = pathname.split("/").filter(Boolean)[0] ?? "";

  useEffect(() => {
    if (ALIASES.has(head)) void router.navigate({ href: head === "questions" ? "/tutor" : head.startsWith("sign-up") || head === "signup-alias" ? "/signup" : "/login", replace: true });
  }, [head, router]);

  if (isPending || ALIASES.has(head)) {
    return (
      <div className="academy">
        <Loading scene label="Opening the Academy…" />
      </div>
    );
  }

  if (!known(pathname)) {
    return (
      <main className="academy not-found route-missing" id="main">
        <span className="eyebrow">FLESHSESH ACADEMY</span>
        <h1>That page isn’t on the campus.</h1>
        <p>The lesson, module or path may have moved. Your saved learning is unchanged.</p>
        <div className="missing-links">
          <a className="button primary" href={withPreviewPrefix("/")}>Back to the Academy</a>
          <a className="button outline" href={withPreviewPrefix("/library")}>Lessons</a>
          <a className="button outline" href={withPreviewPrefix("/tutor")}>Questions</a>
          <a className="button outline" href={withPreviewPrefix("/support")}>Support</a>
        </div>
      </main>
    );
  }

  const academyUser = user && !gateSession ? user : null;
  const identity = academyUser ? { name: academyUser.displayName || "Learner", email: academyUser.primaryEmail || "" } : null;
  return <AcademyApp route={pathname || "/"} identity={identity} />;
}
