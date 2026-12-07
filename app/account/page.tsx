import { SessionPanel } from "@/components/SessionPanel";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account",
  description: "Demo session with authentication disabled.",
};

export default function AccountPage() {
  return (
    <article className="page narrow">
      <p className="eyebrow">Authentication disabled</p>
      <h1>Account</h1>
      <p className="lede">
        There is no sign-in form. The page calls <code>/api/session</code>, which returns a fictional learner when
        demo mode is on. No password, identifier document, or contact address is collected.
      </p>
      <SessionPanel />
    </article>
  );
}
