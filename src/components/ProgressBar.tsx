"use client";

import { useEffect, useState } from "react";

export default function ProgressBar() {
  const [progress, setProgress] = useState(8);

  useEffect(() => {
    let value = 8;
    const interval = window.setInterval(() => {
      value = value >= 96 ? 8 : value + Math.random() * 3.2;
      setProgress(Math.min(96, Math.round(value)));
    }, 850);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="progress-wrap">
      <div className="progress-labels">
        <span>OUVERTURE DES MÉMOIRES...</span>
        <span>{progress}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progression décorative"
      >
        <div className="progress-fill" style={{ width: `${progress}%` }} />
        <span className="progress-glint" style={{ left: `${progress}%` }} />
      </div>
    </div>
  );
}
