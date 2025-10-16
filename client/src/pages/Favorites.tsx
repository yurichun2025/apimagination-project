
import React, { useEffect, useState } from "react";
import { api } from "../api";

type Fav = { id: number; name: string };

export default function Favorites() {
  const [favs, setFavs] = useState<Fav[]>([]);

  async function load() {
    const res = await api.get<Fav[]>("/favorites");
    setFavs(res.data);
  }

  async function remove(name: string) {
    await api.delete(`/favorites/${encodeURIComponent(name)}`);
    await load();
  }

  useEffect(() => { load(); }, []);

  return (
    <section style={{maxWidth: 640}}>
      <h2>Favorites</h2>
      {!favs.length && <p>No favorites yet. Add some from the Search page.</p>}
      <ul>
        {favs.map(f => (
          <li key={f.id} style={{marginBottom: 8, display: "flex", gap: 8, alignItems: "center"}}>
            <span style={{textTransform: "capitalize"}}>{f.name}</span>
            <button onClick={() => remove(f.name)} style={{padding: "4px 8px", borderRadius: 8}}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
