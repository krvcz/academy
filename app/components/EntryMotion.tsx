"use client";

import { useEffect } from "react";

/**
 * Kit „taste-skill” czeka z animacją słów hero na klasę .is-entered
 * (html.m-enter ustawia skrypt w <head>, zanim cokolwiek się namaluje).
 */
export function EntryMotion() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-enter]");
    if (!hero) return;
    const id = window.requestAnimationFrame(() =>
      hero.classList.add("is-entered"),
    );
    return () => window.cancelAnimationFrame(id);
  }, []);

  return null;
}
