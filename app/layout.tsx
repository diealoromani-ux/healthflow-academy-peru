import { DemoBanner } from "@/components/DemoBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "HealthFlow Academy Perú",
    template: "%s · HealthFlow Academy Perú",
  },
  description:
    "Public demo of a health-management teaching app: queueing, service-line finance, and fictional Peruvian case sketches. No live accounts, payments, or model APIs.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <DemoBanner />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
