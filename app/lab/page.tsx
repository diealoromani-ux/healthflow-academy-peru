import { FlowCanvas } from "@/components/FlowCanvas";
import { labStations } from "@/lib/sample-data";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Flow lab",
  description: "Three.js view of a fictional emergency path: triage, consult, observation.",
};

export default function LabPage() {
  return (
    <article className="page">
      <p className="eyebrow">Three.js</p>
      <h1>Flow lab</h1>
      <p className="lede">
        The scene is a schematic of the operations lesson, not a floor plan. Markers travel from triage through
        consult to observation. Orbit the model to see the path. The wait you would actually measure is calculated
        on the operations page, not inside the animation.
      </p>
      <FlowCanvas />
      <ul className="station-list">
        {labStations.map((station) => (
          <li key={station.name}>
            <strong>{station.name}</strong>
            <span>{station.detail}</span>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/learn/operations">Open the queue calculator</Link>
      </p>
    </article>
  );
}
