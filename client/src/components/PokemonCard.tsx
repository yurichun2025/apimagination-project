
import React from "react";

type Props = {
  name: string;
  id?: number;
  sprite?: string | null;
  types?: string[];
  abilities?: string[];
};

export default function PokemonCard({ name, id, sprite, types = [], abilities = [] }: Props) {
  return (
    <div style={{border: "1px solid #ddd", borderRadius: 12, padding: 16, maxWidth: 320}}>
      <h3 style={{marginTop: 0, textTransform: "capitalize"}}>
        {name} {id ? `#${id}` : ""}
      </h3>
      {sprite && <img src={sprite} alt={name} width={200} height={200} style={{imageRendering: "pixelated"}}/>}
      <div><strong>Types:</strong> {types.join(", ") || "-"}</div>
      <div><strong>Abilities:</strong> {abilities.join(", ") || "-"}</div>
    </div>
  );
}
