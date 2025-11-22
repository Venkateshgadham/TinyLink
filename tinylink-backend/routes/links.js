import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

/* CREATE SHORT LINK */
router.post("/", async (req, res) => {
  const { url, code } = req.body;

  if (!url) return res.status(400).json({ error: "URL is required" });

  if (code) {
    const [exists] = await db.query("SELECT * FROM links WHERE code = ?", [code]);
    if (exists.length > 0) return res.status(409).json({ error: "Code already exists" });
  }

  const short = code || Math.random().toString(36).substring(2, 8);

  await db.query(
    "INSERT INTO links (code, url) VALUES (?, ?)",
    [short, url]
  );

  res.status(201).json({ code: short });
});

/* LIST ALL LINKS */
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM links ORDER BY created_at DESC");
  res.json(rows);
});

/* GET STATS */
router.get("/:code", async (req, res) => {
  const { code } = req.params;

  const [rows] = await db.query("SELECT * FROM links WHERE code = ?", [code]);
  if (rows.length === 0) return res.status(404).json({ error: "Not found" });

  res.json(rows[0]);
});

/* DELETE LINK */
router.delete("/:code", async (req, res) => {
  const { code } = req.params;

  await db.query("DELETE FROM links WHERE code = ?", [code]);
  res.json({ success: true });
});

export default router;
