import { sql } from "drizzle-orm";
import { Router } from "express";
import { db, priceInterestTable } from "@workspace/db";

const EVENTS = ["seen", "clicked"];
const router = Router();
/** Adds one to an anonymous total. The browser sends each event once. */
router.post("/price-interest", async (req, res) => {
  const event = req.body?.event;
  if (typeof event !== "string" || !EVENTS.includes(event)) {
    res.status(400).json({ error: "Unknown event" });
    return;
  }
  try {
    await db
      .insert(priceInterestTable)
      .values({ event, total: 1 })
      .onConflictDoUpdate({
        target: priceInterestTable.event,
        set: { total: sql`${priceInterestTable.total} + 1` },
      });
    res.status(204).end();
  } catch {
    res.status(503).json({ error: "Count unavailable" });
  }
});
/** Owner only: every /api/admin path sits behind requireAdmin (app.ts). */
router.get("/admin/price-interest", async (_req, res) => {
  try {
    const rows = await db.select().from(priceInterestTable);
    const total = (event: string) =>
      rows.find((row) => row.event === event)?.total ?? 0;
    res.json({ seen: total("seen"), clicked: total("clicked") });
  } catch {
    res.status(503).json({ error: "Count unavailable" });
  }
});
export default router;
