import { Router } from "express";
import { db, applicationsTable } from "@workspace/db";
import { SubmitApplicationBody } from "@workspace/api-zod";

const router = Router();

router.post("/applications", async (req, res) => {
  const parsed = SubmitApplicationBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid application data" });
  }

  try {
    const [application] = await db
      .insert(applicationsTable)
      .values(parsed.data)
      .returning();

    res.status(201).json({
      ...application,
      created_at: application.created_at.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to save application");
    res.status(500).json({ error: "Failed to submit application" });
  }
});

export default router;
