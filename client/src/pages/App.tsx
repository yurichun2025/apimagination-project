
import React from "react";
import { Routes, Route, Link, NavLink } from "react-router-dom";
import Home from "./Home";
import Search from "./Search";
import Favorites from "./Favorites";

export default function App() {
  return (
    <div style={{fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"}}>
      <header style={{display: "flex", gap: 16, padding: 16, alignItems: "center", borderBottom: "1px solid #eee"}}>
        <Link to="/" style={{fontWeight: 700}}>APImagination</Link>
        <nav style={{display: "flex", gap: 12}}>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/favorites">Favorites</NavLink>
        </nav>
      </header>
      <main style={{padding: 16}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
      <footer style={{padding: 16, borderTop: "1px solid #eee", textAlign: "center"}}>
        Built with React + Express + SQLite + PokéAPI
      </footer>
    </div>
  );
}
