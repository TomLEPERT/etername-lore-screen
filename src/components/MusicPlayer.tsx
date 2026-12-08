"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [available, setAvailable] = useState(true);
  const [volume, setVolume] = useState(0.35);
  const [showVolume, setShowVolume] = useState(false);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  async function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) return;

    if (enabled) {
      audio.pause();
      setEnabled(false);
      return;
    }

    try {
      await audio.play();
      setEnabled(true);
      setAvailable(true);
    } catch {
      setAvailable(false);
      setEnabled(false);
    }
  }

  return (
    <div className="music-control">
      <audio
        ref={audioRef}
        src="/audio/ambient.mp3"
        loop
        preload="none"
        onError={() => setAvailable(false)}
      />
      <button
        className={`sound-button ${enabled ? "sound-active" : ""}`}
        onClick={toggleAudio}
        aria-label={enabled ? "Couper la musique" : "Activer la musique"}
        title={enabled ? "Couper la musique" : "Activer la musique"}
      >
        <span className="sound-icon" aria-hidden="true">{enabled ? "♫" : "♪"}</span>
        <span>{enabled ? "SON ACTIVÉ" : "ACTIVER LE SON"}</span>
      </button>
      {enabled && (
        <button
          className="volume-toggle"
          onClick={() => setShowVolume((value) => !value)}
          aria-label="Afficher le volume"
        >
          ◖
        </button>
      )}
      {enabled && showVolume && (
        <label className="volume-popover">
          <span>VOLUME</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label="Volume de la musique"
          />
        </label>
      )}
      {!available && (
        <span className="audio-hint">Ajoutez public/audio/ambient.mp3</span>
      )}
    </div>
  );
}
