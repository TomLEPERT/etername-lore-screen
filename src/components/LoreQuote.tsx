import { useEffect, useState } from "react";

type Quote = { text: string; source: string };

export default function LoreQuote({ quote }: { quote: Quote }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(false);
    const timeout = window.setTimeout(() => setVisible(true), 180);
    return () => window.clearTimeout(timeout);
  }, [quote]);

  return (
    <div className={`quote-copy ${visible ? "is-visible" : ""}`}>
      <p className="quote-text">{quote.text}</p>
      <p className="quote-source">{quote.source}</p>
    </div>
  );
}
