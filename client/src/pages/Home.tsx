
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section style={{maxWidth: 720}}>
      <h1>Welcome to APImagination</h1>
      <p>
        This demo app satisfies the Full Stack DeCal Project 2 requirements:
        React with Hooks, React Router, Axios to call an HTTPS API, Express backend, and a database.
      </p>
      <p>
        Try the <Link to="/search">Search</Link> page to look up Pokémon data via the backend proxy,
        and then add a Pokémon to your <Link to="/favorites">Favorites</Link> stored in SQLite.
      </p>
    </section>
  );
}
