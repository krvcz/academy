"use client";

import { useEffect, useState } from "react";

type Parts = { days: string; hours: string; minutes: string; seconds: string };

const ZERO: Parts = { days: "00", hours: "00", minutes: "00", seconds: "00" };

const pad = (value: number) => String(Math.max(0, value)).padStart(2, "0");

function diff(target: number, now: number): Parts {
  const rest = Math.max(0, target - now);
  const seconds = Math.floor(rest / 1000);
  return {
    days: pad(Math.floor(seconds / 86400)),
    hours: pad(Math.floor((seconds % 86400) / 3600)),
    minutes: pad(Math.floor((seconds % 3600) / 60)),
    seconds: pad(seconds % 60),
  };
}

export function Countdown({ target }: { target: string }) {
  const [parts, setParts] = useState<Parts>(ZERO);

  useEffect(() => {
    const targetTime = new Date(target).getTime();
    const tick = () => setParts(diff(targetTime, Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return (
    <dl className="countdown__units" aria-live="off">
      <div className="countdown__unit">
        <dt className="countdown__label">Dni</dt>
        <dd className="countdown__value">{parts.days}</dd>
      </div>
      <div className="countdown__unit">
        <dt className="countdown__label">Godz.</dt>
        <dd className="countdown__value">{parts.hours}</dd>
      </div>
      <div className="countdown__unit">
        <dt className="countdown__label">Min.</dt>
        <dd className="countdown__value">{parts.minutes}</dd>
      </div>
      <div className="countdown__unit">
        <dt className="countdown__label">Sek.</dt>
        <dd className="countdown__value">{parts.seconds}</dd>
      </div>
    </dl>
  );
}
