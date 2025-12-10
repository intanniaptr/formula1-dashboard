import React, { useState, useEffect } from "react";
import { circuits } from "../data/circuits";
import Notification from "./Notification";

export default function RaceForm({ onSave, editing, onCancel }) {
  const [form, setForm] = useState({
    id: "",
    name: "",
    circuit: "",
    country: "",
    dateStart: "",
    dateEnd: "",
    circuitImg: "",
  });

  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    if (editing) {
      setForm(editing);
    } else {
      setForm({
        id: "",
        name: "",
        circuit: "",
        country: "",
        dateStart: "",
        dateEnd: "",
        circuitImg: "",
      });
    }
  }, [editing]);

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "circuit") {
      const selected = circuits.find((c) => c.name === value);
      setForm((prev) => ({
        ...prev,
        circuit: value,
        circuitImg: selected ? selected.img : "",
        country: selected ? selected.country : "",
      }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  }

  const playSound = () => {
    const audio = document.getElementById("notifSound");
    if (audio) audio.play();
  };

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.dateStart || !form.dateEnd) {
      alert("Please fill Race Name, Date Start and Date End.");
      return;
    }

    onSave({
      ...form,
      id: form.id || `race-${Date.now()}`,
    });

    if (!editing) {
      playSound();
      setShowNotif(true);

      setTimeout(() => setShowNotif(false), 2000);

      setForm({
        id: "",
        name: "",
        circuit: "",
        country: "",
        dateStart: "",
        dateEnd: "",
        circuitImg: "",
      });
    }
  }

  return (
    <>
      {showNotif && <Notification message="Race added successfully!" />}

      <form className="race-form" onSubmit={handleSubmit}>
        <label>
          Race name :
          <input name="name" value={form.name} onChange={handleChange} />
        </label>

        <label>
          Circuit :
          <select
            name="circuit"
            value={form.circuit}
            onChange={handleChange}
            className="dropdown"
          >
            <option value="">Select Circuit</option>
            {circuits.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        {form.circuitImg && (
          <div style={{ marginTop: 10 }}>
            <img
              src={form.circuitImg}
              alt="Circuit preview"
              style={{
                width: "70%",
                maxWidth: "280px",
                borderRadius: 10,
                border: "1px solid #ccc",
                display: "block",
                margin: "10px auto",
              }}
            />
          </div>
        )}

        <label>
          Country :
          <input name="country" value={form.country} onChange={handleChange} />
        </label>

        <label>
          Date Start
          <input
            type="date"
            name="dateStart"
            value={form.dateStart}
            onChange={handleChange}
          />
        </label>

        <label>
          Date End
          <input
            type="date"
            name="dateEnd"
            value={form.dateEnd}
            onChange={handleChange}
          />
        </label>

        <div style={{ marginTop: 12 }}>
          <button type="submit" className="btn-primary">
            {editing ? "Update" : "Save"}
          </button>

          {editing && (
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </>
  );
}