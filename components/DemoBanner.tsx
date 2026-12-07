import { isDemoMode } from "@/lib/demo";

export function DemoBanner() {
  const demo = isDemoMode();
  return (
    <p className={demo ? "demo-banner" : "demo-banner off"} role="status">
      {demo
        ? "Demo mode is on. The figures are fictional sample data. Sign-in, payments, and model APIs are disabled."
        : "Demo mode is off. Live sign-in, payments, and model APIs are not configured, so those actions stay closed."}
    </p>
  );
}
