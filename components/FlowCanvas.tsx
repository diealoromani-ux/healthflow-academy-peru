"use client";

import dynamic from "next/dynamic";

const FlowScene = dynamic(() => import("@/components/FlowScene"), {
  ssr: false,
  loading: () => <div className="canvas-fallback">Loading the flow model…</div>,
});

export function FlowCanvas({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={compact ? "canvas-frame compact" : "canvas-frame"}>
      <div className="canvas-stage">
        <FlowScene />
      </div>
      <figcaption>
        Fictional emergency flow, left to right: triage, consult, observation. Drag to orbit. The tokens are markers,
        not patients.
      </figcaption>
    </figure>
  );
}
