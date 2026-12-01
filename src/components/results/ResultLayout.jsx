// Kerangka bersama halaman Scores dan Points: judul, tab, pencarian
import { NavLink } from "react-router-dom";
import Reveal from "../Reveal";
import "./Results.css";

function ResultLayout({ description, query, onQueryChange, children }) {
  return (
    <section className="results">
      {/* Berisi nama praktikan, jadi diminta tidak diindeks mesin pencari */}
      <meta name="robots" content="noindex" />

      <div className="results-wrap">
        <Reveal>
          <p className="results-eyebrow">Practicum results</p>
          <h1>Scores and Points</h1>
          <p className="results-muted">{description}</p>
        </Reveal>

        <Reveal className="results-controls" delay={100}>
          <nav className="results-tabs" aria-label="Scores and Points">
            <NavLink to="/scores">Scores</NavLink>
            <NavLink to="/points">Points</NavLink>
          </nav>
          <input
            type="search"
            className="results-search"
            placeholder="Search by name…"
            aria-label="Search by name"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </Reveal>

        <Reveal className="results-stack" delay={200}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export default ResultLayout;
