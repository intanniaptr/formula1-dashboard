const KEY = "races_v1";

const sample = [
  {
    id: "race-1",
    name: "Australian Grand Prix",
    circuit: "Albert Park",
    country: "Australia",
    dateStart: "2025-03-14",
    dateEnd: "2025-03-16",
  },
  {
    id: "race-2",
    name: "Japanese Grand Prix",
    circuit: "Suzuka International Racing Course",
    country: "Japan",
    dateStart: "2025-04-04",
    dateEnd: "2025-04-06",
  },
];

export function loadRaces() {
  try {
    const raw = localStorage.getItem(KEY);

    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(sample));
      return sample;
    }

    return JSON.parse(raw);
  } catch (err) {
    console.error("loadRaces error:", err);
    return sample;
  }
}

export function saveRaces(races) {
  localStorage.setItem(KEY, JSON.stringify(races));
}