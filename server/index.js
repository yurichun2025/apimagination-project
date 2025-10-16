
import express from "express";
import cors from "cors";
import axios from "axios";
import Database from "better-sqlite3";

const PORT = process.env.PORT || 5174; // separate from Vite dev server
const app = express();
app.use(cors());
app.use(express.json());

// --- Database setup ---
const db = new Database("data.db");
db.pragma("journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL
  );
`);

// --- Routes ---

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Proxy to external API (PokeAPI) and normalize response
app.get("/api/pokemon/:name", async (req, res) => {
  const { name } = req.params;
  try {
    const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name.toLowerCase())}`;
    const { data } = await axios.get(url, { timeout: 10000 });
    const payload = {
      id: data.id,
      name: data.name,
      height: data.height,
      weight: data.weight,
      sprites: {
        front_default: data.sprites?.front_default || null,
        other_official: data.sprites?.other?.["official-artwork"]?.front_default || null
      },
      types: data.types.map(t => t.type.name),
      abilities: data.abilities.map(a => a.ability.name)
    };
    res.json(payload);
  } catch (err) {
    res.status(404).json({ error: "Pokemon not found" });
  }
});

// Favorites CRUD (minimal)
app.get("/api/favorites", (req, res) => {
  const stmt = db.prepare("SELECT id, name FROM favorites ORDER BY name ASC");
  res.json(stmt.all());
});

app.post("/api/favorites", (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "name is required" });
  }
  try {
    const stmt = db.prepare("INSERT OR IGNORE INTO favorites (name) VALUES (?)");
    stmt.run(name.toLowerCase());
    res.status(201).json({ ok: true, name: name.toLowerCase() });
  } catch (e) {
    res.status(500).json({ error: "Failed to add favorite" });
  }
});

app.delete("/api/favorites/:name", (req, res) => {
  const { name } = req.params;
  const stmt = db.prepare("DELETE FROM favorites WHERE name = ?");
  const result = stmt.run(name.toLowerCase());
  res.json({ deleted: result.changes });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
