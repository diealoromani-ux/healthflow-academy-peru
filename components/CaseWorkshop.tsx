"use client";

import type { TeachingCase } from "@/lib/sample-data";
import { useState } from "react";

export function CaseWorkshop({ item }: { item: TeachingCase }) {
  const [choice, setChoice] = useState<string | null>(null);
  const selected = item.options.find((option) => option.id === choice) ?? null;

  return (
    <article className="case-card" id={item.slug}>
      <p className="eyebrow">{item.kicker}</p>
      <h2>{item.title}</h2>
      <p>{item.narrative}</p>
      <fieldset>
        <legend>{item.question}</legend>
        {item.options.map((option) => (
          <label key={option.id} className="choice">
            <input
              type="radio"
              name={item.slug}
              value={option.id}
              checked={choice === option.id}
              onChange={() => setChoice(option.id)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </fieldset>
      {selected ? (
        <p className="teaching-note" aria-live="polite">
          {selected.note}
        </p>
      ) : null}
    </article>
  );
}
