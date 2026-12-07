"use client";

import { useEffect, useState } from "react";

type SessionView = {
  status: "loading" | "ready" | "error";
  message: string;
  name: string | null;
};

const INITIAL: SessionView = {
  status: "loading",
  message: "Asking the demo session route…",
  name: null,
};

function readSession(body: unknown, ok: boolean): SessionView {
  if (!body || typeof body !== "object") {
    return { status: "error", message: "Unexpected session response.", name: null };
  }
  const record = body as { message?: unknown; learner?: { displayName?: unknown } | null };
  const message = typeof record.message === "string" ? record.message : "No message returned.";
  const name =
    record.learner && typeof record.learner.displayName === "string" ? record.learner.displayName : null;
  return { status: ok ? "ready" : "error", message, name };
}

export function SessionPanel() {
  const [view, setView] = useState<SessionView>(INITIAL);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/session");
        const body: unknown = await response.json();
        if (!cancelled) setView(readSession(body, response.ok));
      } catch {
        if (!cancelled) {
          setView({
            status: "error",
            message: "The session request failed before a response arrived.",
            name: null,
          });
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="result" aria-live="polite">
      <p className="eyebrow">{view.status === "loading" ? "Loading" : "Session route"}</p>
      {view.name ? <p className="display-name">{view.name}</p> : null}
      <p>{view.message}</p>
    </div>
  );
}
