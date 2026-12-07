import { CheckoutPanel } from "@/components/CheckoutPanel";
import { modules } from "@/lib/sample-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enroll",
  description: "Sample catalog with payments disabled.",
};

export default function EnrollPage() {
  return (
    <article className="page narrow">
      <p className="eyebrow">Payments disabled</p>
      <h1>Enroll</h1>
      <p className="lede">
        The lessons are open in this demo. There is no price to pay and no payment provider. Checkout posts to{" "}
        <code>/api/checkout</code> and returns a charge of zero without reading a card.
      </p>
      <ul className="catalog">
        {modules.map((item) => (
          <li key={item.href}>
            <strong>{item.title}</strong>
            <span>Included in the demo</span>
          </li>
        ))}
      </ul>
      <CheckoutPanel />
    </article>
  );
}
