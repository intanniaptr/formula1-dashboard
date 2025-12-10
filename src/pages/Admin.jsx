import React, { useState } from "react";
import RaceForm from "../components/RaceForm";

export default function Admin({ races, onSaveRace, onDeleteRace, setPage }) {
  const [editing, setEditing] = useState(null);
  const [selectedYear, setSelectedYear] = useState(2025);

  function startEdit(race) {
    setEditing(race);
  }

  function handleSave(race) {
    onSaveRace(race);
    setEditing(null);
  }

  function handleCancel() {
    setEditing(null);
  }

  const allYears = [];
  for (let y = 2025; y <= 2030; y++) allYears.push(y);

  const filteredRaces = races.filter(
    (r) => new Date(r.dateStart).getFullYear() === selectedYear
  );

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-title">
          <img src="/logos/f1-red.png" className="f1-logo" />
          <h1>FORMULA 1 RACE CALENDAR</h1>
        </div>
        <div className="nav">
          <button onClick={() => setPage("user")}>Calendar</button>
          <button onClick={() => setPage("admin")}>Add Race</button>
        </div>
      </header>

      <main className="container admin-page">
        <h1 className="admin-title">Manage Races</h1>

        <div className="admin-content">
          <div className="admin-form">
            <h3>Add New Race</h3>
            <RaceForm
              editing={editing}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          </div>

          <div className="admin-table">
            <h3>Existing Races</h3>

            <div style={{ marginBottom: "12px", textAlign: "left" }}>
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

            <div className="table">
              <div className="table-row table-head">
                <div>Race Name</div>
                <div>Start</div>
                <div>End</div>
                <div>Circuit</div>
                <div>Image</div>
                <div>Actions</div>
              </div>

              {filteredRaces.length === 0 && (
                <p style={{ marginTop: "12px" }}>No races in {selectedYear}.</p>
              )}

              {filteredRaces.map((r) => (
                <div className="table-row" key={r.id}>
                  <div>{r.name}</div>
                  <div>{r.dateStart}</div>
                  <div>{r.dateEnd}</div>
                  <div>{r.circuit}</div>

                  <div>
                    {r.circuitImg ? (
                      <img
                        src={r.circuitImg}
                        alt={r.circuit}
                        style={{
                          width: "70px",
                          height: "50px",
                          objectFit: "contain",
                          borderRadius: "6px",
                          border: "1px solid #ddd",
                        }}
                      />
                    ) : (
                      <span style={{ color: "#999" }}>-</span>
                    )}
                  </div>

                  <div className="action-buttons">
                    <button className="btn-edit" onClick={() => startEdit(r)}>
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => onDeleteRace(r.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
