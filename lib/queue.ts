export type QueueSuccess = {
  ok: true;
  offeredLoad: number;
  utilization: number;
  probabilityOfWaiting: number;
  waitInQueueHours: number;
  sojournHours: number;
  meanQueueLength: number;
};

export type QueueFailure = {
  ok: false;
  error: string;
};

export type QueueResult = QueueSuccess | QueueFailure;

/**
 * Steady-state M/M/c (Erlang C) for a teaching calculator.
 * Arrival rate and service rate share the same time unit (per hour in the UI).
 */
export function solveQueue(lambda: number, mu: number, servers: number): QueueResult {
  if (!Number.isFinite(lambda) || !Number.isFinite(mu) || !Number.isFinite(servers)) {
    return { ok: false, error: "Enter numeric arrival rate, service rate, and server count." };
  }
  if (lambda <= 0 || mu <= 0) {
    return { ok: false, error: "Arrival rate and service rate must be greater than zero." };
  }
  if (!Number.isInteger(servers) || servers < 1 || servers > 30) {
    return { ok: false, error: "Server count must be a whole number from 1 to 30." };
  }

  const offeredLoad = lambda / mu;
  if (offeredLoad >= servers) {
    return {
      ok: false,
      error:
        "This staffing plan is unstable: arrivals must stay below servers × service rate, or the queue grows without a steady state.",
    };
  }

  let term = 1;
  let sum = 1;
  for (let k = 1; k < servers; k += 1) {
    term *= offeredLoad / k;
    sum += term;
  }
  const offeredLoadToC = term * (offeredLoad / servers);
  const waitingFactor = servers / (servers - offeredLoad);
  const probabilityOfWaiting = (offeredLoadToC * waitingFactor) / (sum + offeredLoadToC * waitingFactor);
  const waitInQueueHours = probabilityOfWaiting / (servers * mu - lambda);

  return {
    ok: true,
    offeredLoad,
    utilization: lambda / (servers * mu),
    probabilityOfWaiting,
    waitInQueueHours,
    sojournHours: waitInQueueHours + 1 / mu,
    meanQueueLength: lambda * waitInQueueHours,
  };
}

export function formatHours(hours: number): string {
  const minutes = hours * 60;
  if (minutes < 90) {
    return `${minutes.toFixed(1)} min`;
  }
  return `${hours.toFixed(2)} h`;
}
