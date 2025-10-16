import express from "express";
import cors from "cors";
import axios from "axios";

// ---- lowdb (파일 기반 DB) 세팅 ----
import { JSONFile } from "lowdb/node";
import { Low } from "lowdb";

const adapter = new JSONFile("db.json");
const db = new Low(adapter, { favorites: [] }); // 기본 스키마
await db.read();
db.data ||= { favorites: [] };
await db.write();

const PORT = process.env.PORT || 5174;
const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// PokéAPI 프록시 (HTTPS 외부 API 호출)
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

// Favorites: list
app.get("/api/favorites", async (req, res) => {
  await db.read();
  res.json(db.data.favorites.map((name, idx) => ({ id: idx + 1, name })));
});

// Favorites: add (중복 방지)
app.post("/api/favorites", async (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "name is required" });
  }
  await db.read();
  const n = name.toLowerCase();
  if (!db.data.favorites.includes(n)) {
    db.data.favorites.push(n);
    await db.write();
  }
  res.status(201).json({ ok: true, name: n });
});

// Favorites: delete
app.delete("/api/favorites/:name", async (req, res) => {
  const n = req.params.name.toLowerCase();
  await db.read();
  const before = db.data.favorites.length;
  db.data.favorites = db.data.favorites.filter(x => x !== n);
  await db.write();
  res.json({ deleted: before - db.data.favorites.length });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
