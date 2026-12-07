import { modules } from "@/lib/sample-data";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lessons",
  description: "Operations, finance, and fictional Peruvian case sketches in the public demo.",
};

export default function LearnPage() {
  return (
    <article className="page">
      <p className="eyebrow">Curriculum</p>
      <h1>Lessons</h1>
      <p className="lede">
        Three self-contained lessons. Each one uses the fictional sample bundled with this repository.
      </p>
      <ul className="module-list">
        {modules.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>
              <span>{item.index}</span>
              <strong>{item.title}</strong>
              <p>{item.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
