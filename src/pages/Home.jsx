import React, { useState } from "react";
import RaceCard from "../components/RaceCard";
import { circuits } from "../data/circuits";

export default function Home({ races, setPage }) {
  const [selectedYear, setSelectedYear] = useState(2025);

  const allYears = [];
  for (let y = 2025; y <= 2030; y++) allYears.push(y);

  const filteredRaces = races.filter(
    (r) => new Date(r.dateStart).getFullYear() === selectedYear
  );

  return (
    <div className="page">
      <section
        className="homepage-hero"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Race Calendar</h1>
          <p>Explore circuits, race schedules, and all Grand Prix events.</p>

          <button
            className="hero-btn"
            onClick={() =>
              document
                .getElementById("calendar-section")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Calendar
          </button>
        </div>
      </section>

      <header className="hero">
        <div className="hero-title">
          <img src="/logos/f1-red.png" alt="F1 Logo" className="f1-logo" />
          <h1 className="page-title">FORMULA 1 RACE CALENDAR</h1>
        </div>

        <div className="nav">
          <button onClick={() => setPage("user")}>Calendar</button>
          <button onClick={() => setPage("admin")}>Add Race</button>
        </div>
      </header>

      <main className="container" id="calendar-section">
        <div style={{ marginBottom: "16px", textAlign: "left" }}>
          <label htmlFor="year" style={{ marginRight: "8px", fontWeight: 600 }}>
          </label>
          <select
            id="year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="year-dropdown"
          >
            {allYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div className="grid">
          {filteredRaces.length === 0 && <p>No races in {selectedYear}.</p>}

          {filteredRaces.map((race) => {
            const circuit = circuits.find((c) => c.name === race.circuit);

            return (
              <RaceCard
                key={race.id}
                race={{
                  ...race,
                  round: circuit?.round ?? "-",
                  country: circuit?.country ?? race.country,
                  circuitImg: circuit?.img ?? race.circuitImg,
                }}
              />
            );
          })}
        </div>
      </main>

      <footer className="footer">
        <p>© Formula 1 Race Calendar — George Russell #63 GF Project</p>
      </footer>
    </div>
  );
}