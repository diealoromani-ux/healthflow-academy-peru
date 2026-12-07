import { CaseWorkshop } from "@/components/CaseWorkshop";
import { teachingCases } from "@/lib/sample-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case sketches",
  description: "Three fictional Peruvian health-service classroom sketches.",
};

export default function CasesPage() {
  return (
    <article className="page">
      <p className="eyebrow">Lesson 03</p>
      <h1>Peruvian case sketches</h1>
      <p className="lede">
        Each sketch is an invented composite for discussion: a highland emergency night, a private operating block in
        Lima, and a social-security polyclinic backlog. They use the same arithmetic as the labs. They are not
        extracts from a medical record, an insurer file, or a ministry report.
      </p>
      <div className="case-list">
        {teachingCases.map((item) => (
          <CaseWorkshop key={item.slug} item={item} />
        ))}
      </div>
    </article>
  );
}
