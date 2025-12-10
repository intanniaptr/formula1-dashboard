import React, { useEffect } from "react";

export default function Notification({ message }) {
  useEffect(() => {
    const audio = new Audio("/sounds/success.mp3");
    audio.volume = 0.4;

    audio.play().catch((err) => {
      console.log("Audio blocked by browser:", err);
    });
  }, []);

  return (
    <div className="notif-wrapper">
      <div className="notif-box">{message}</div>
    </div>
  );
}
