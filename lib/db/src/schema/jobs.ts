import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const jobsTable = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull().default("Healthcare Assistant"),
  location: text("location").notNull(),
  salary_min: integer("salary_min").notNull(),
  salary_max: integer("salary_max").notNull(),
  hours_per_week: integer("hours_per_week").notNull().default(38),
  employment_type: text("employment_type").notNull().default("Full-Time"),
  visa_sponsorship: boolean("visa_sponsorship").notNull().default(true),
  description: text("description").notNull(),
  requirements: text("requirements").array().notNull().default([]),
  created_at: timestamp("created_at").notNull().defaultNow(),
});

export const insertJobSchema = createInsertSchema(jobsTable).omit({ id: true, created_at: true });
export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobsTable.$inferSelect;
