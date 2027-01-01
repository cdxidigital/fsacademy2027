import { useEffect, useState, type FormEvent } from "react";
import { ButtonLink, ErrorPanel, PageHeading } from "./ui";
import { post, request, type ApiError } from "@/lib/academy/types";

type AccountRow = { email: string; name: string; joined: string; lessons: number };
type FeedbackRow = { id: string; page: string; kind: string; comment: string; createdAt: string; email: string | null };
type Desk =
  | { staff: false; claim: true }
  | {
      staff: true;
      you: string;
      counts: { accounts: number; profiles: number; feedback: number; visits7d: number };
      accounts: AccountRow[];
      feedback: FeedbackRow[];
    };

function when(value: string) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Perth" }).format(date);
}

export default function Manage() {
  const [desk, setDesk] = useState<Desk | null>(null);
  const [error, setError] = useState("");
  const [key, setKey] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setError("");
    try {
      setDesk(await request<Desk>("/api/manage"));
    } catch (failure) {
      const message = (failure as ApiError).message || "The desk could not be opened.";
      if (/sign in/i.test(message)) setDesk(null);
      setError(message);
    }
  }

  useEffect(() => { void load(); }, []);

  async function claim(event: FormEvent) {
    event.preventDefault();
    setBusy("claim");
    setNotice("");
    setError("");
    try {
      await post("/api/manage", { action: "claim", key });
      setKey("");
      await load();
    } catch (failure) {
      setError((failure as ApiError).message || "The desk could not be claimed.");
    } finally {
      setBusy("");
    }
  }

  async function addStaff(event: FormEvent) {
    event.preventDefault();
    setBusy("add");
    setNotice("");
    setError("");
    try {
      const result = await post<{ added: string }>("/api/manage", { action: "add", email });
      setEmail("");
      setNotice(`${result.added} can open the desk.`);
      await load();
    } catch (failure) {
      setError((failure as ApiError).message || "That person could not be added.");
    } finally {
      setBusy("");
    }
  }

  return (
    <section className="page-section manage-page">
      <PageHeading kicker="ACADEMY DESK" title={<>Run the beta.<br/><em>From here.</em></>} description="Accounts, learner profiles and the notes testers leave. This is not a public page." />
      {error && <ErrorPanel message={error} retry={() => void load()} />}
      {!desk && !error && <p>Opening the desk…</p>}
      {error && /sign in/i.test(error) && <ButtonLink href="/login?next=/manage">Log in to the desk</ButtonLink>}
      {desk && !desk.staff && (
        <form className="panel account-panel manage-claim" onSubmit={claim}>
          <span className="eyebrow">FIRST MANAGER</span>
          <h2>Claim this desk.</h2>
          <p>Sign in with the Academy email you want to manage from, then enter the desk key. Only one claim is accepted.</p>
          <label className="field">Desk key<input value={key} onChange={(event) => setKey(event.target.value)} type="password" autoComplete="off" required /></label>
          <button className="button primary" type="submit" disabled={busy === "claim"}>{busy === "claim" ? "Checking…" : "Open the desk"}</button>
        </form>
      )}
      {desk && desk.staff && (
        <>
          <p className="small-text">Signed in as {desk.you}.</p>
          <div className="manage-counts">
            <article><strong>{desk.counts.accounts}</strong><span>Accounts</span></article>
            <article><strong>{desk.counts.profiles}</strong><span>Learner profiles</span></article>
            <article><strong>{desk.counts.feedback}</strong><span>Notes shown</span></article>
            <article><strong>{desk.counts.visits7d}</strong><span>Visits, 7 days</span></article>
          </div>
          <div className="panel">
            <span className="eyebrow">ACCOUNTS</span>
            <h2>Who has signed up.</h2>
            <div className="manage-table" role="table" aria-label="Academy accounts">
              <div className="manage-row head" role="row"><span>Email</span><span>Name</span><span>Joined</span><span>Lessons</span></div>
              {desk.accounts.map((row) => (
                <div className="manage-row" role="row" key={row.email}>
                  <span>{row.email}</span>
                  <span>{row.name}</span>
                  <span>{when(row.joined)}</span>
                  <span>{row.lessons}</span>
                </div>
              ))}
              {desk.accounts.length === 0 && <p>No accounts yet.</p>}
            </div>
          </div>
          <div className="panel">
            <span className="eyebrow">TESTER NOTES</span>
            <h2>Feedback from the site.</h2>
            {desk.feedback.length === 0 && <p>No notes yet.</p>}
            <ul className="manage-notes">
              {desk.feedback.map((note) => (
                <li key={note.id}>
                  <strong>{note.kind}</strong>
                  <span>{note.page}</span>
                  <time dateTime={note.createdAt}>{when(note.createdAt)}</time>
                  {note.email && <span>{note.email}</span>}
                  <p>{note.comment}</p>
                </li>
              ))}
            </ul>
          </div>
          <form className="panel account-panel" onSubmit={addStaff}>
            <span className="eyebrow">STAFF</span>
            <h2>Add another manager.</h2>
            <p>They need an Academy account first. They use the same email and password to open this desk.</p>
            <label className="field">Email<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required /></label>
            {notice && <p className="notice" role="status">{notice}</p>}
            <button className="button outline" type="submit" disabled={busy === "add"}>{busy === "add" ? "Adding…" : "Add to the desk"}</button>
          </form>
        </>
      )}
    </section>
  );
}
