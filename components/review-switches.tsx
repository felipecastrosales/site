"use client";

import { useSyncExternalStore } from "react";

import { reviewOptions, type ReviewKey } from "@/lib/theme";

function readOption(key: ReviewKey) {
  const value = document.documentElement.getAttribute(`data-${key}`);
  const { values } = reviewOptions[key];

  return values.includes(value as never) ? (value as string) : values[0];
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: Object.keys(reviewOptions).map((key) => `data-${key}`),
  });

  return () => observer.disconnect();
}

function Group({
  option,
  label,
  names,
}: {
  option: ReviewKey;
  label: string;
  names: Record<string, string>;
}) {
  const current = useSyncExternalStore<string | null>(
    subscribe,
    () => readOption(option),
    () => null,
  );

  function choose(next: string) {
    document.documentElement.setAttribute(`data-${option}`, next);

    try {
      localStorage.setItem(option, next);
    } catch {
      // Storage blocked: the choice lasts for this page only.
    }
  }

  return (
    <div className="review-group" role="group" aria-label={label}>
      <span aria-hidden="true">{label}</span>
      {reviewOptions[option].values.map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={current === null ? undefined : current === value}
          data-option={`${option}-${value}`}
          onClick={() => choose(value)}
        >
          <span className="review-name">{names[value]}</span>
        </button>
      ))}
    </div>
  );
}

// Temporary review controls: Felipe compares open choices on the real site
// (DESIGN.md › Open questions). Remove each group once it is decided.
export function ReviewSwitches({
  groups,
}: {
  groups: Array<{ option: ReviewKey; label: string; names: Record<string, string> }>;
}) {
  return (
    <div className="review">
      {groups.map((group) => (
        <Group key={group.option} {...group} />
      ))}
    </div>
  );
}
