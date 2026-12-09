"use client";

import { useEffect, useState } from "react";

/**
 * Kit pokazuje pasek dopiero, gdy główne CTA hero zniknie nad górną krawędzią
 * (data-bar="shown") i chowa go, kiedy CTA znów jest na ekranie — nigdy nie
 * powtarza akcji, którą widać.
 */
export function ActionBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const cta = document.querySelector<HTMLElement>(
      ".hero .btn-row .btn--primary",
    );
    if (!cta) return;
    const onScroll = () => {
      setShown(cta.getBoundingClientRect().bottom < 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      className="actionbar"
      aria-label="Szybki dostęp do zapisu"
      data-bar={shown ? "shown" : "hidden"}
      inert={!shown}
    >
      <a className="btn btn--primary" href="#dolacz">
        Dołącz do Akademii
      </a>
    </nav>
  );
}
