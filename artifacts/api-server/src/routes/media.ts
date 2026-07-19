import { Router } from "express";
import { db, mediaTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";

const router = Router();

function isValidMediaInput(body: unknown): body is {
  title?: string;
  description?: string;
  media_type: "photo" | "video";
  object_path: string;
} {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  if (b.media_type !== "photo" && b.media_type !== "video") return false;
  if (typeof b.object_path !== "string" || !b.object_path) return false;
  return true;
}

router.get("/media", async (req, res) => {
  try {
    const items = await db
      .select()
      .from(mediaTable)
      .orderBy(desc(mediaTable.created_at));
    res.json(items.map((m) => ({ ...m, created_at: m.created_at.toISOString() })));
  } catch (err) {
    req.log.error({ err }, "Failed to list media");
    res.status(500).json({ error: "Failed to fetch media" });
  }
});

router.post("/media", async (req, res) => {
  if (!isValidMediaInput(req.body)) {
    return res.status(400).json({ error: "Invalid media data" });
  }
  const { title = "", description = "", media_type, object_path } = req.body;
  try {
    const [item] = await db
      .insert(mediaTable)
      .values({ title, description, media_type, object_path })
      .returning();
    res.status(201).json({ ...item, created_at: item.created_at.toISOString() });
  } catch (err) {
    req.log.error({ err }, "Failed to save media");
    res.status(500).json({ error: "Failed to save media" });
  }
});

router.delete("/media/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  try {
    await db.delete(mediaTable).where(eq(mediaTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete media");
    res.status(500).json({ error: "Failed to delete media" });
  }
});

export default router;
