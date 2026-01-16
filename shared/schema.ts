import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(), // Cargo
  type: text("type").notNull(), // Tipo de trabajo: Tiempo completo, etc.
  pay: text("pay"), // Opcional
  description: text("description").notNull(),
  contact: text("contact").notNull(), // WhatsApp/Teléfono
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  createdAt: true
});

export type Job = typeof jobs.$inferSelect;
export type InsertJob = z.infer<typeof insertJobSchema>;
