import { isDemoMode } from "@/lib/demo";
import { sampleLearner } from "@/lib/sample-data";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDemoMode()) {
    return NextResponse.json(
      {
        authenticated: false,
        mode: "unconfigured",
        learner: null,
        message: "Demo mode is off and no authentication provider is configured. No password is accepted.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({
    authenticated: false,
    mode: "demo",
    learner: sampleLearner,
    message:
      "Authentication is disabled. Alex Quispe is a fictional sample learner, not a signed-in account. No password was read.",
  });
}
