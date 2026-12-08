"use client";

import { useEffect, useState } from "react";
import lore from "@/data/lore.json";
import MusicPlayer from "./MusicPlayer";
import LoreQuote from "./LoreQuote";
import ProgressBar from "./ProgressBar";

const QUOTE_INTERVAL_MS = 12_000;

export default function LoadingScreen() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setQuoteIndex((current) => (current + 1) % lore.length);
    }, QUOTE_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="loading-screen">
      <div className="background-image" aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="topbar">
        <a className="wordmark" href="#" aria-label="Etern'Âme">
          <img
            src="/images/logo.svg"
            alt=""
            className="wordmark-symbol"
          />
          <span>ETER<span className="wordmark-apostrophe">N'</span>ÂME</span>
        </a>
        <div className="topbar-caption">LES MÉMOIRES D'ERENVARD</div>
        <MusicPlayer />
      </header>

      <section className="center-content" aria-live="polite">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          <span>UN MONDE DE CHOIX ET DE CONSEQUENCES</span>
          <span className="eyebrow-line" />
        </div>

        <div className="title-wrap">
          <p className="pretitle">Bienvenue en</p>
          <h1>ERENVARD</h1>
          <p className="subtitle">Chaque âme porte le poids d'une histoire.</p>
        </div>

        <div className="quote-frame">
          <span className="quote-mark" aria-hidden="true">“</span>
          <LoreQuote quote={lore[quoteIndex]} />
          <span className="quote-bottom-rule" />
        </div>
      </section>

      <footer className="bottom-content">
        <ProgressBar />
        <div className="footer-meta">
          <span>LES CHRONIQUES CONTINUENT</span>
          <span className="footer-separator" aria-hidden="true" />
          <span>PRENEZ GARDE À CE QUI VOUS OBSERVE</span>
        </div>
      </footer>
    </main>
  );
}
