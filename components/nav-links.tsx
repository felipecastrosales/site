"use client";

import { useEffect, useState } from "react";

import { useBarePathname } from "@/lib/use-bare-pathname";

type Item = {
  id: string | null;
  href: string;
  label: string;
};

// Links point at the sections of the one-page home. On the home, the
// section in view is marked as current.
export function NavLinks({
  label,
  items,
}: {
  label: string;
  items: Item[];
}) {
  const onHome = useBarePathname() === "/";
  const [active, setActive] = useState<string | null>(null);
  const ids = items.map((item) => item.id ?? "").join(" ");

  useEffect(() => {
    if (!onHome) {
      return;
    }

    const targets = ids
      .split(" ")
      .map((id) => (id ? document.getElementById(id) : null))
      .filter((node): node is HTMLElement => node !== null);
    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visible.delete(entry.target.id);
          }
        }

        const first = [...visible.entries()].sort((a, b) => a[1] - b[1])[0];
        setActive(first ? first[0] : null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    targets.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, [onHome, ids]);

  return (
    <nav className="site-nav" aria-label={label}>
      <ul className="nav-list">
        {items.map((item) => {
          const current = onHome && (item.id ?? null) === active;

          return (
            <li key={item.href} data-home={item.id ? undefined : ""}>
              <a href={item.href} aria-current={current ? "true" : undefined}>
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
