"use client";

import { formatHours, solveQueue } from "@/lib/queue";
import { defaultQueue } from "@/lib/sample-data";
import { useMemo, useState } from "react";

export function QueueLab() {
  const [arrival, setArrival] = useState(String(defaultQueue.arrivalPerHour));
  const [service, setService] = useState(String(defaultQueue.servicePerHour));
  const [servers, setServers] = useState(String(defaultQueue.servers));

  const result = useMemo(
    () => solveQueue(Number(arrival), Number(service), Number(servers)),
    [arrival, service, servers],
  );

  return (
    <form className="lab-grid" onSubmit={(event) => event.preventDefault()}>
      <div className="fields">
        <label htmlFor="arrival">
          Arrivals per hour
          <input
            id="arrival"
            inputMode="decimal"
            value={arrival}
            onChange={(event) => setArrival(event.target.value)}
          />
        </label>
        <label htmlFor="service">
          Services per hour, per server
          <input
            id="service"
            inputMode="decimal"
            value={service}
            onChange={(event) => setService(event.target.value)}
          />
        </label>
        <label htmlFor="servers">
          Servers
          <input
            id="servers"
            inputMode="numeric"
            value={servers}
            onChange={(event) => setServers(event.target.value)}
          />
        </label>
      </div>
      <div className="result" aria-live="polite">
        {result.ok ? (
          <dl>
            <div>
              <dt>Utilization</dt>
              <dd>{(result.utilization * 100).toFixed(1)}%</dd>
            </div>
            <div>
              <dt>Chance of waiting</dt>
              <dd>{(result.probabilityOfWaiting * 100).toFixed(1)}%</dd>
            </div>
            <div>
              <dt>Mean wait in queue</dt>
              <dd>{formatHours(result.waitInQueueHours)}</dd>
            </div>
            <div>
              <dt>Mean time in system</dt>
              <dd>{formatHours(result.sojournHours)}</dd>
            </div>
            <div>
              <dt>Mean queue length</dt>
              <dd>{result.meanQueueLength.toFixed(2)}</dd>
            </div>
          </dl>
        ) : (
          <p className="warning">{result.error}</p>
        )}
      </div>
    </form>
  );
}
