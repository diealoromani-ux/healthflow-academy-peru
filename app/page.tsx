import { FlowCanvas } from "@/components/FlowCanvas";
import { modules } from "@/lib/sample-data";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Health-management teaching · Perú</p>
          <h1>Practice the arithmetic of a health service before changing a real one.</h1>
          <p className="lede">
            HealthFlow Academy Perú is an interactive lesson in hospital operations, service-line finance, and
            Peruvian case discussion. This deployment is a public demo: every number is a bundled sample, and the
            pages run without accounts, payment providers, or model APIs.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/learn/operations">
              Open the operations lab
            </Link>
            <Link className="button secondary" href="/lab">
              View the flow model
            </Link>
          </div>
        </div>
        <FlowCanvas compact />
      </section>

      <section className="section">
        <h2>Three lessons in the demo</h2>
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
      </section>

      <section className="section split">
        <div>
          <h2>What demo mode keeps off</h2>
          <ul className="plain-list">
            <li>Sign-in returns a fictional learner and never asks for a password.</li>
            <li>Checkout has no card field and records a charge of zero.</li>
            <li>The tutor matches keywords against local lesson notes.</li>
          </ul>
        </div>
        <div className="aside">
          <h2>What this demo is not</h2>
          <p>
            It is not a medical device, not a patient registry, and not a source of official Peruvian health
            statistics. The highland hospital, the Lima clinic, and the polyclinic are classroom composites.
          </p>
        </div>
      </section>
    </>
  );
}
