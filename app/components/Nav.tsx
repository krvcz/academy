"use client";

import { useState } from "react";
import { nav, site } from "../content";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav nav--centre${open ? " is-open" : ""}`}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Przejdź do treści
        </a>
        <a className="nav__logo" href="#top" aria-label={site.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/logo-ac-green.png"
            alt="Aesthetic Consulting"
            width={600}
            height={275}
          />
        </a>
        <nav className="nav__links" aria-label="Nawigacja strony">
          {nav.map((item) => (
            <div className="nav__item" key={item.href}>
              <a
                className="nav__link"
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#dolacz">
            Dołącz do Akademii
          </a>
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
