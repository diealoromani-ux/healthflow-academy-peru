"use client";

import { formatSoles, solveContribution } from "@/lib/finance";
import { serviceLines, type ServiceLine } from "@/lib/sample-data";
import { useMemo, useState } from "react";

export function FinanceLab() {
  const [lineId, setLineId] = useState(serviceLines[0].id);
  const selected = serviceLines.find((line) => line.id === lineId) ?? serviceLines[0];
  const [price, setPrice] = useState(String(selected.price));
  const [variableCost, setVariableCost] = useState(String(selected.variableCost));
  const [fixedCost, setFixedCost] = useState(String(selected.fixedCost));

  const result = useMemo(
    () => solveContribution(Number(price), Number(variableCost), Number(fixedCost)),
    [price, variableCost, fixedCost],
  );

  function applyLine(line: ServiceLine) {
    setLineId(line.id);
    setPrice(String(line.price));
    setVariableCost(String(line.variableCost));
    setFixedCost(String(line.fixedCost));
  }

  return (
    <form className="lab-grid" onSubmit={(event) => event.preventDefault()}>
      <div className="fields">
        <label htmlFor="line">
          Sample service line
          <select
            id="line"
            value={lineId}
            onChange={(event) => {
              const line = serviceLines.find((item) => item.id === event.target.value);
              if (line) applyLine(line);
            }}
          >
            {serviceLines.map((line) => (
              <option key={line.id} value={line.id}>
                {line.name}
              </option>
            ))}
          </select>
        </label>
        <p className="field-note">{selected.note}</p>
        <label htmlFor="price">
          Price (PEN)
          <input id="price" inputMode="decimal" value={price} onChange={(event) => setPrice(event.target.value)} />
        </label>
        <label htmlFor="variable">
          Variable cost (PEN)
          <input
            id="variable"
            inputMode="decimal"
            value={variableCost}
            onChange={(event) => setVariableCost(event.target.value)}
          />
        </label>
        <label htmlFor="fixed">
          Fixed cost for the period (PEN)
          <input
            id="fixed"
            inputMode="decimal"
            value={fixedCost}
            onChange={(event) => setFixedCost(event.target.value)}
          />
        </label>
      </div>
      <div className="result" aria-live="polite">
        {result.ok ? (
          <dl>
            <div>
              <dt>Contribution</dt>
              <dd>{formatSoles(result.contribution)}</dd>
            </div>
            <div>
              <dt>Margin</dt>
              <dd>{(result.margin * 100).toFixed(1)}%</dd>
            </div>
            <div>
              <dt>Break-even volume</dt>
              <dd>{result.breakEvenVolume === null ? "No positive contribution" : result.breakEvenVolume.toFixed(1)}</dd>
            </div>
          </dl>
        ) : (
          <p className="warning">{result.error}</p>
        )}
      </div>
    </form>
  );
}
