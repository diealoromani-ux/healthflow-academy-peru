"use client";

import { useState, type FormEvent } from "react";

type CheckoutView = {
  message: string;
  charged: boolean | null;
};

export function CheckoutPanel() {
  const [pending, setPending] = useState(false);
  const [view, setView] = useState<CheckoutView | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    try {
      const response = await fetch("/api/checkout", { method: "POST" });
      const body: unknown = await response.json();
      const record =
        body && typeof body === "object" ? (body as { message?: unknown; charged?: unknown }) : {};
      setView({
        message: typeof record.message === "string" ? record.message : "No message returned.",
        charged: typeof record.charged === "boolean" ? record.charged : null,
      });
    } catch {
      setView({
        message: "The checkout request failed before a response arrived.",
        charged: null,
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="stack-form" onSubmit={onSubmit}>
      <p>There is no card field. The button only calls the local checkout route.</p>
      <button className="button" type="submit" disabled={pending}>
        {pending ? "Contacting checkout…" : "Attempt checkout"}
      </button>
      {view ? (
        <p className="teaching-note" aria-live="polite">
          {view.charged === false ? "Charged: no. " : null}
          {view.message}
        </p>
      ) : null}
    </form>
  );
}
