import { sql } from "drizzle-orm";
import { Router } from "express";
import { db, usageTotalsTable } from "@workspace/db";

/** Matches USAGE_EVENTS in the web app's lib/usage.ts. */
const EVENTS = [
  "opened",
  "passage1",
  "passage2",
  "seen",
  "clicked",
  "joined",
  "passage3",
  "drill",
];
const router = Router();
/** Adds one to each anonymous total. A browser sends each event once. */
router.post("/usage", async (req, res) => {
  const events: unknown = req.body?.events;
  if (
    !Array.isArray(events) ||
    !events.length ||
    new Set(events).size !== events.length ||
    !events.every((event) => EVENTS.includes(event))
  ) {
    res.status(400).json({ error: "Unknown event" });
    return;
  }
  try {
    // One fixed order, so two requests never lock rows against each other.
    const values = EVENTS.filter((event) => events.includes(event)).map(
      (event) => ({ event, total: 1 }),
    );
    await db
      .insert(usageTotalsTable)
      .values(values)
      .onConflictDoUpdate({
        target: usageTotalsTable.event,
        set: { total: sql`${usageTotalsTable.total} + 1` },
      });
    res.status(204).end();
  } catch {
    res.status(503).json({ error: "Count unavailable" });
  }
});
/** Owner only: every /api/admin path sits behind requireAdmin (app.ts). */
router.get("/admin/usage", async (_req, res) => {
  try {
    const rows = await db.select().from(usageTotalsTable);
    res.json(
      Object.fromEntries(
        EVENTS.map((event) => [
          event,
          rows.find((row) => row.event === event)?.total ?? 0,
        ]),
      ),
    );
  } catch {
    res.status(503).json({ error: "Count unavailable" });
  }
});
export default router;
