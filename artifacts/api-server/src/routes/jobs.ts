import { Router } from "express";
import { db } from "@workspace/db";
import { jobsTable } from "@workspace/db";

const router = Router();

router.get("/jobs", async (req, res) => {
  try {
    const jobs = await db.select().from(jobsTable).orderBy(jobsTable.created_at);
    res.json(jobs.map((j) => ({ ...j, created_at: j.created_at.toISOString() })));
  } catch (err) {
    req.log.error({ err }, "Failed to list jobs");
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
});

export default router;
