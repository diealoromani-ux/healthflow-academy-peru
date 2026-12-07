import { FinanceLab } from "@/components/FinanceLab";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service-line finance",
  description: "Contribution margin and break-even volume on fictional prices in soles.",
};

export default function FinancePage() {
  return (
    <article className="page">
      <p className="eyebrow">Lesson 02</p>
      <h1>Service-line finance</h1>
      <p className="lede">
        Contribution is the price of one unit minus its variable cost. Margin is contribution divided by price.
        Break-even volume is the period fixed cost divided by contribution, when contribution is positive. Amounts
        are soles. The three lines are invented so the demo can run without a hospital’s ledger.
      </p>
      <FinanceLab />
      <section className="prose">
        <h2>What the sample does not decide</h2>
        <p>
          A positive contribution does not mean a service should expand. The fixed cost in the form is an assigned
          teaching number, not rent, payroll, or a device quote. Changing the price here does not update a catalog
          anywhere else.
        </p>
      </section>
    </article>
  );
}
