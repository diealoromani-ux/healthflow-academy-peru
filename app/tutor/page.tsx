import { TutorPanel } from "@/components/TutorPanel";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demo tutor",
  description: "Local keyword tutor. No model provider is called.",
};

export default function TutorPage() {
  return (
    <article className="page narrow">
      <p className="eyebrow">Local script</p>
      <h1>Demo tutor</h1>
      <p className="lede">
        The tutor answers from notes bundled with this demo: queues, contribution, the three case sketches, and how
        demo mode works. The request goes to <code>/api/tutor</code>. That route does not call a model provider and
        does not store the question.
      </p>
      <TutorPanel />
    </article>
  );
}
