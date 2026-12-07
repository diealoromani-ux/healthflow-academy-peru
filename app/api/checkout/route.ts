import { isDemoMode } from "@/lib/demo";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST() {
  if (!isDemoMode()) {
    return NextResponse.json(
      {
        charged: false,
        mode: "unconfigured",
        message: "Demo mode is off and no payment provider is configured. Nothing was charged.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({
    charged: false,
    mode: "demo",
    amount: 0,
    currency: "PEN",
    message: "Payments are disabled. No card number was read and nothing was charged.",
  });
}
