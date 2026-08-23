"use client";

import { useEffect, useState } from "react";
import { getLenis } from "./lenis-singleton";

type LoadingScreenProps = {
  onDone: () => void;
  minDuration?: number;
};

export default function LoadingScreen({ onDone, minDuration = 1400 }: LoadingScreenProps) {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setClosing(true);
      window.setTimeout(onDone, 350);
    }, minDuration);

    return () => window.clearTimeout(timer);
  }, [minDuration, onDone]);

  return (
    <div className="loading-screen" data-closing={closing} role="status" aria-live="polite">
      <span className="loading-screen__icon" aria-hidden="true">
        🎁
      </span>
      <div className="loading-screen__dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="loading-screen__label">Wrapping up a little surprise…</p>
    </div>
  );
}
