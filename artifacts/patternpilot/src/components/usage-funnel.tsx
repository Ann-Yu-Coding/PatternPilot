import { MONTHLY_PRICE_USD } from "../lib/product-config";
import { FUNNEL, type FunnelStep, type UsageEvent } from "../lib/usage";

const LABELS: Record<FunnelStep, string> = {
  opened: "Opened the practice page",
  passage1: "Finished 1 passage",
  passage2: "Finished 2 passages",
  seen: `Saw the US$${MONTHLY_PRICE_USD} price`,
  clicked: "Clicked the button",
  joined: "Left an email",
  passage3: "Finished a 3rd passage",
};

export function UsageFunnel({ totals }: { totals: Record<UsageEvent, number> }) {
  const first = totals.opened;
  return (
    <section className="usage-funnel">
      <h2>From first visit to third passage</h2>
      {!first ? (
        <p>No one has been counted yet.</p>
      ) : (
        <>
          <ol>
            {FUNNEL.map((step, i) => {
              const count = totals[step];
              const before = i ? totals[FUNNEL[i - 1]] : 0;
              return (
                <li key={step}>
                  <span className="usage-label">{LABELS[step]}</span>
                  <span className="usage-track" aria-hidden="true">
                    <span style={{ width: `${(count / first) * 100}%` }} />
                  </span>
                  <span className="usage-count">
                    <strong>{count}</strong>
                    {i > 0 && before > 0 && (
                      <small>{Math.round((count / before) * 100)}% continued</small>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
          <p>
            <strong>{totals.drill}</strong> of {first} finished a follow-up drill.
          </p>
        </>
      )}
      <p className="usage-note">
        Each browser counts once per step. This browser is no longer counted.
      </p>
    </section>
  );
}
