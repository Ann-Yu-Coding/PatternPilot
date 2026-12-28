import { readHistory } from "./history-storage";
import type { History } from "./practice-history";

/** The funnel, in order. A step counts only after every step before it. */
export const FUNNEL = [
  "opened",
  "passage1",
  "passage2",
  "seen",
  "clicked",
  "joined",
  "passage3",
] as const;
export type FunnelStep = (typeof FUNNEL)[number];
export type UsageEvent = FunnelStep | "drill";
/** Steps that practice history can't show, so the page reports them. */
type Noted = "opened" | "seen" | "clicked" | "joined";
type Usage = { noted: Noted[]; sent: UsageEvent[]; off?: boolean };

/** Everything this browser has reached. Passages count once each. */
export function reachedEvents(noted: Noted[], history: History): UsageEvent[] {
  if (!noted.includes("opened")) return [];
  const passages = new Set(history.attempts.map((a) => a.passageId)).size;
  const reached = (step: FunnelStep) =>
    step === "passage1"
      ? passages >= 1
      : step === "passage2"
        ? passages >= 2
        : step === "passage3"
          ? passages >= 3
          : noted.includes(step);
  const stop = FUNNEL.findIndex((step) => !reached(step));
  const events: UsageEvent[] = FUNNEL.slice(0, stop < 0 ? undefined : stop);
  return history.drills?.length ? [...events, "drill"] : events;
}

const KEY = "pp-usage";
function read(): Usage | null {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      noted: Array.isArray(value.noted) ? value.noted : [],
      sent: Array.isArray(value.sent) ? value.sent : [],
      off: value.off === true,
    };
  } catch {
    return null;
  }
}
function write(usage: Usage): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(usage));
    return true;
  } catch {
    return false;
  }
}

let sending = false;
/** Sends steps not sent before. Without storage nothing is counted. */
async function send() {
  const usage = read();
  if (sending || !usage || usage.off) return;
  const events = reachedEvents(usage.noted, readHistory()).filter(
    (event) => !usage.sent.includes(event),
  );
  if (!events.length) return;
  sending = true;
  let ok = false;
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}api/usage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ events }),
      keepalive: true,
    });
    ok = response.ok;
    const latest = read();
    if (ok && latest) write({ ...latest, sent: [...latest.sent, ...events] });
  } catch {
    /* Counting never gets in the learner's way; the next step tries again. */
  } finally {
    sending = false;
  }
  if (ok) void send();
}

export function noteUsage(step: Noted) {
  const usage = read();
  if (!usage || usage.off) return;
  if (!usage.noted.includes(step) && !write({ ...usage, noted: [...usage.noted, step] }))
    return;
  void send();
}
/** The owner's own browser would distort a small test, so it isn't counted. */
export function stopCountingThisBrowser() {
  const usage = read();
  if (usage && !usage.off) write({ ...usage, off: true });
}
if (typeof window !== "undefined")
  window.addEventListener("pp-history-change", () => void send());
