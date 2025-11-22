import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./config/db.js";
import linkRoutes from "./routes/links.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/healthz", (req, res) => {
  res.status(200).json({ ok: true, version: "1.0" });
});
app.use("/api/links", linkRoutes);
app.get("/:code", async (req, res) => {
  const { code } = req.params;

  try {
    const [rows] = await db.query(
      "SELECT * FROM links WHERE code = ?",
      [code]
    );

    if (rows.length === 0) {
      return res.status(404).send("Not found");
    }

    const link = rows[0];
    await db.query(
      "UPDATE links SET clicks = clicks + 1, last_clicked = NOW() WHERE code = ?",
      [code]
    );
    return res.redirect(302, link.url);

  } catch (err) {
    console.error("Error in redirect:", err);
    return res.status(500).json({ error: "Server error" });
  }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`TinyLink backend running on port ${PORT}`);
});
