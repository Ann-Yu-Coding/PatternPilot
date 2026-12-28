import { useEffect, useState } from "react";
import { AdminAccess } from "./admin-access";
import { UsageFunnel } from "./usage-funnel";
import { stopCountingThisBrowser, type UsageEvent } from "../lib/usage";

type Entry = { email: string; createdAt: string };

function WaitlistTable({ secret }: { secret: string }) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [totals, setTotals] = useState<Record<UsageEvent, number> | null>(null);
  const [failed, setFailed] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let current = true;
    const load = (path: string) =>
      fetch(`${import.meta.env.BASE_URL}api/admin/${path}`, {
        headers: { Authorization: `Bearer ${secret}` },
        cache: "no-store",
      }).then((r) => (r.ok ? r.json() : Promise.reject(new Error())));
    Promise.all([load("waitlist"), load("usage")])
      .then(([emails, counts]) => {
        if (!current) return;
        setEntries(emails);
        setTotals(counts);
        stopCountingThisBrowser();
      })
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [secret]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        (entries || []).map((e) => e.email).join("\n"),
      );
      setMessage("Copied.");
    } catch {
      setMessage("Couldn’t copy. Select the emails and copy them yourself.");
    }
  };
  return (
    <div className="learner-page">
      <main className="learner-main admin-waitlist">
        <h1>How the test is going</h1>
        {totals && <UsageFunnel totals={totals} />}
        {failed ? (
          <p role="alert">Couldn’t load this page. Refresh and try again.</p>
        ) : !entries ? (
          <p>Loading…</p>
        ) : !entries.length ? (
          <p>No emails yet.</p>
        ) : (
          <>
            <div className="admin-waitlist-bar">
              <p>
                {entries.length} {entries.length === 1 ? "person" : "people"}{" "}
                left an email
              </p>
              <button className="learner-button secondary" onClick={copy}>
                Copy all emails
              </button>
            </div>
            <p role="status">{message}</p>
            <ul>
              {entries.map((e) => (
                <li key={e.email}>
                  <span>{e.email}</span>
                  <time dateTime={e.createdAt}>
                    {new Date(e.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}

export function AdminWaitlist() {
  return <AdminAccess>{(secret) => <WaitlistTable secret={secret} />}</AdminAccess>;
}
