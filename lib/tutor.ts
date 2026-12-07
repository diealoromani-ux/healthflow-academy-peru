const TOPICS: { pattern: RegExp; answer: string }[] = [
  {
    pattern: /queue|erlang|wait|arrival|server|rho|utili[sz]ation|triage/i,
    answer:
      "The operations lab uses a steady-state M/M/c model (Erlang C). Utilization is arrivals divided by (servers × service rate). If that ratio is 1 or more, the calculator stops because the queue would grow without a steady state. The default sample is 7.5 arrivals per hour, 3 services per hour, and 4 servers (utilization 62.5%). Those figures are fictional.",
  },
  {
    pattern: /cost|price|margin|contribution|break-?even|soles|pen|finance/i,
    answer:
      "Contribution on a sample service line is price minus variable cost, in soles. Margin is that contribution divided by price. Break-even volume is fixed cost divided by contribution, and only when contribution is positive. The three price lists on the finance page are invented.",
  },
  {
    pattern: /case|highland|festival|operating|polyclinic|no-show|backlog|peru|peruvian|lima/i,
    answer:
      "The three case sketches are invented composites for a classroom: a highland emergency night, a private operating block, and a polyclinic backlog. They are not records from a hospital, insurer, or patient, and they are not official Peruvian statistics.",
  },
  {
    pattern: /demo|auth|sign-?in|password|payment|stripe|api key|model|openai|privacy|patient/i,
    answer:
      "Demo mode is the public default. Sign-in returns a fictional learner and stores no password. Checkout records no card and charges nothing. This tutor is a local keyword script: the server does not call a model provider and does not keep the question.",
  },
];

const FALLBACK =
  "This demo tutor only answers from the bundled lessons: queues, contribution margin, the three fictional cases, and how demo mode works. It does not call a model provider. Try a question about waiting time, contribution, or the polyclinic sketch.";

export function answerTutor(question: string): string {
  const text = question.trim();
  if (!text) {
    return "Ask something about the bundled lessons. An empty question has no local match.";
  }
  const match = TOPICS.find((topic) => topic.pattern.test(text));
  return match ? match.answer : FALLBACK;
}
