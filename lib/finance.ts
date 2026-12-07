export type FinanceSuccess = {
  ok: true;
  contribution: number;
  margin: number;
  breakEvenVolume: number | null;
};

export type FinanceFailure = {
  ok: false;
  error: string;
};

export type FinanceResult = FinanceSuccess | FinanceFailure;

/** Unit contribution and break-even volume for one fictional service line. Amounts are PEN. */
export function solveContribution(price: number, variableCost: number, fixedCost: number): FinanceResult {
  if (![price, variableCost, fixedCost].every(Number.isFinite)) {
    return { ok: false, error: "Enter numeric price, variable cost, and fixed cost." };
  }
  if (price <= 0) {
    return { ok: false, error: "Price must be greater than zero." };
  }
  if (variableCost < 0 || fixedCost < 0) {
    return { ok: false, error: "Costs cannot be negative." };
  }

  const contribution = price - variableCost;
  return {
    ok: true,
    contribution,
    margin: contribution / price,
    breakEvenVolume: contribution > 0 ? fixedCost / contribution : null,
  };
}

export function formatSoles(amount: number): string {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    maximumFractionDigits: 0,
  }).format(amount);
}
