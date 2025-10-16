
import React, { useEffect, useState } from "react";
import { api } from "../api";
import PokemonCard from "../components/PokemonCard";

type Poke = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: { front_default?: string | null; other_official?: string | null };
  types: string[];
  abilities: string[];
};

export default function Search() {
  const [query, setQuery] = useState("pikachu");
  const [data, setData] = useState<Poke | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState<string | null>(null);

  async function fetchPokemon(name: string) {
    setLoading(true); setError(null); setData(null); setAdded(null);
    try {
      const res = await api.get<Poke>(`/pokemon/${encodeURIComponent(name)}`);
      setData(res.data);
    } catch (e) {
      setError("Not found. Try a different name (e.g., bulbasaur, charmander).");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPokemon(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function addFavorite() {
    if (!data) return;
    await api.post("/favorites", { name: data.name });
    setAdded(data.name);
  }

  return (
    <section style={{display: "grid", gap: 12}}>
      <h2>Search Pokémon</h2>
      <div style={{display: "flex", gap: 8}}>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Enter a Pokémon name..."
          style={{padding: 8, borderRadius: 8, border: "1px solid #ccc", minWidth: 280}}
        />
        <button onClick={() => fetchPokemon(query)} style={{padding: "8px 12px", borderRadius: 8}}>
          Search
        </button>
        {data && <button onClick={addFavorite} style={{padding: "8px 12px", borderRadius: 8}}>Add to Favorites</button>}
      </div>
      {loading && <p>Loading…</p>}
      {error && <p style={{color: "crimson"}}>{error}</p>}
      {data && (
        <PokemonCard
          name={data.name}
          id={data.id}
          sprite={data.sprites.other_official ?? data.sprites.front_default ?? null}
          types={data.types}
          abilities={data.abilities}
        />
      )}
      {added && <p>✅ Added to favorites: {added}</p>}
    </section>
  );
}
