import { integer, pgTable, text } from "drizzle-orm/pg-core";
/** Anonymous totals only: no visitor, email or time is stored. */
export const priceInterestTable = pgTable("price_interest", {
  event: text("event").primaryKey(),
  total: integer("total").notNull().default(0),
});
