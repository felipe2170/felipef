"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Links to the sections of a long page. It marks the section in view.
 * On wide screens both variants are a list that stays beside the text.
 * On small screens "bar" is a row that scrolls sideways below the header,
 * and "list" is closed until the reader opens it.
 */
export function SectionNav({
  label,
  items,
  variant,
}: {
  label: string;
  items: { id: string; label: string }[];
  variant: "bar" | "list";
}) {
  const [current, setCurrent] = useState("");
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const ids = items.map(({ id }) => id).join(" ");

  useEffect(() => {
    const sections = ids
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const passed = sections.filter(
        (section) => section.getBoundingClientRect().top <= line,
      );
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
      setCurrent((atEnd ? sections : passed).at(-1)?.id ?? "");
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);

  // Keep the current link in view when the row is wider than the screen.
  useEffect(() => {
    const row = list.current;
    const link = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!row || !link || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2,
    });
  }, [current]);

  return (
    <nav className={`section-nav section-nav--${variant}`} aria-label={label}>
      {variant === "list" && (
        <>
          <p className="section-nav__label">{label}</p>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {label}
          </button>
        </>
      )}
      <ul ref={list} data-open={open}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={current === item.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
