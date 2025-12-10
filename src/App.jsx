import React, { useEffect, useState } from "react";
import Home from "./pages/Home.jsx";
import Admin from "./pages/Admin.jsx";
import { loadRaces, saveRaces } from "./Services/dataService";
import "./styles.css";

function App() {
  const [races, setRaces] = useState([]);
  const [page, setPage] = useState("user");

  useEffect(() => {
    setRaces(loadRaces());
  }, []);

  useEffect(() => {
    saveRaces(races);
  }, [races]);

  function handleSaveRace(race) {
    setRaces((prev) => {
      const exists = prev.find((p) => p.id === race.id);
      if (exists) {
        return prev.map((p) => (p.id === race.id ? race : p));
      }
      return [...prev, race];
    });
  }

  function handleDeleteRace(id) {
    if (!window.confirm("Delete this race?")) return;
    setRaces((prev) => prev.filter((r) => r.id !== id));
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  return (
    <div>
      {page === "user" ? (
        <Home races={races} setPage={setPage} />
      ) : (
        <Admin
          races={races}
          onSaveRace={handleSaveRace}
          onDeleteRace={handleDeleteRace}
          setPage={setPage}
        />
      )}
    </div>
  );
}

export default App;
