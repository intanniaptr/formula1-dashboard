import React from "react";
import "./../styles.css";

export default function RaceCard({ race }) {
  const round =
    race.round && !isNaN(Number(race.round))
      ? Number(race.round)
      : "-";

  function formatRaceDate(start, end) {
    if (!start || !end) return "-";

    const monthNames = [
      "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
      "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
    ];

    const s = new Date(start);
    const e = new Date(end);

    const sDay = s.getDate();
    const eDay = e.getDate();
    const month = monthNames[s.getMonth()];

    return `${sDay} – ${eDay} ${month}`;
  }

  function formatDateForCalendar(dateStr) {
    const date = new Date(dateStr);
    const yyyy = date.getUTCFullYear();
    const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(date.getUTCDate()).padStart(2, "0");
    const hh = String(date.getUTCHours()).padStart(2, "0");
    const min = String(date.getUTCMinutes()).padStart(2, "0");
    const ss = String(date.getUTCSeconds()).padStart(2, "0");

    return `${yyyy}${mm}${dd}T${hh}${min}${ss}Z`;
  }

  const startDate = formatDateForCalendar(race.dateStart);
  const endDate = formatDateForCalendar(race.dateEnd || race.dateStart);

  const handleDownloadICS = () => {
    const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:F1 ${race.name}
DESCRIPTION:Grand Prix at ${race.circuit}
DTSTART:${startDate}
DTEND:${endDate}
LOCATION:${race.circuit}
END:VEVENT
END:VCALENDAR
    `.trim();

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `F1-${race.name}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="racecard fullwidth">
      <div className="racecard-top">
        <div className="racecard-left">
          <h2 className="rc-title">FORMULA 1 {race.name?.toUpperCase()}</h2>
          <p className="rc-round">ROUND {round}</p>
          <div className="rc-flag-row">
            <img
              src={`/flags/${race.country?.toLowerCase()}.png`}
              className="rc-flag"
              alt={race.country}
            />
            <span className="rc-country">{race.country?.toUpperCase()}</span>
          </div>
        </div>

        <div className="racecard-right">
          <p className="rc-circuit-name">{race.circuit}</p>
          {race.circuitImg && (
            <img
              src={race.circuitImg}
              className="rc-circuit-img"
              alt={race.circuit}
            />
          )}
        </div>
      </div>

      <div
        className="racecard-date aesthetic"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div className="date-badge">
          <span className="emoji">🏁</span>
          <span className="date-text">
            {formatRaceDate(race.dateStart, race.dateEnd)}
          </span>
        </div>

        <button
          onClick={handleDownloadICS}
          style={{
            padding: "6px 10px",
            background: "#111",
            color: "#00e6c6",
            fontWeight: "600",
            borderRadius: "6px",
            border: "1px solid #00e6c6",
            fontSize: "13px",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Add to Calendar
        </button>
      </div>
    </div>
  );
}
