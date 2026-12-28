import { useEffect, useState } from "react";
import { AdminAccess } from "./admin-access";
import { MONTHLY_PRICE_USD } from "../lib/product-config";

type Entry = { email: string; createdAt: string };

function WaitlistTable({ secret }: { secret: string }) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [price, setPrice] = useState<{ seen: number; clicked: number } | null>(
    null,
  );
  const [failed, setFailed] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let current = true;
    const load = (path: string) =>
      fetch(`${import.meta.env.BASE_URL}api/admin/${path}`, {
        headers: { Authorization: `Bearer ${secret}` },
        cache: "no-store",
      }).then((r) => (r.ok ? r.json() : Promise.reject(new Error())));
    Promise.all([load("waitlist"), load("price-interest")])
      .then(([emails, counts]) => {
        if (!current) return;
        setEntries(emails);
        setPrice(counts);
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
        <h1>Seed users</h1>
        {price && (
          <dl className="admin-price">
            <div>
              <dt>Saw the US${MONTHLY_PRICE_USD} price</dt>
              <dd>{price.seen}</dd>
            </div>
            <div>
              <dt>Clicked the button</dt>
              <dd>{price.clicked}</dd>
            </div>
            <div>
              <dt>Left an email</dt>
              <dd>{entries?.length ?? 0}</dd>
            </div>
          </dl>
        )}
        {failed ? (
          <p role="alert">Couldn’t load this page. Refresh and try again.</p>
        ) : !entries ? (
          <p>Loading…</p>
        ) : !entries.length ? (
          <p>No one has joined yet.</p>
        ) : (
          <>
            <div className="admin-waitlist-bar">
              <p>
                {entries.length} {entries.length === 1 ? "person" : "people"}{" "}
                joined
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
