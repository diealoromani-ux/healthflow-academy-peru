"use client";

import { useState, type FormEvent } from "react";

type TutorResponse = {
  answer?: string | null;
  message?: string;
};

export function TutorPanel() {
  const [question, setQuestion] = useState("What does utilization mean in the queue lab?");
  const [pending, setPending] = useState(false);
  const [reply, setReply] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const body = (await response.json()) as TutorResponse;
      setReply(body.answer ?? body.message ?? "The tutor returned an empty response.");
    } catch {
      setReply("The tutor request failed before a response arrived.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="stack-form" onSubmit={onSubmit}>
      <label htmlFor="question">
        Question
        <textarea
          id="question"
          rows={4}
          maxLength={500}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
        />
      </label>
      <button className="button" type="submit" disabled={pending}>
        {pending ? "Checking the local notes…" : "Ask the demo tutor"}
      </button>
      {reply ? (
        <p className="teaching-note" aria-live="polite">
          {reply}
        </p>
      ) : null}
    </form>
  );
}
