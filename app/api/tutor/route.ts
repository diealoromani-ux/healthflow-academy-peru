import { isDemoMode } from "@/lib/demo";
import { answerTutor } from "@/lib/tutor";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function readQuestion(body: unknown): string {
  if (!body || typeof body !== "object" || !("question" in body)) return "";
  const question = body.question;
  return typeof question === "string" ? question.slice(0, 500) : "";
}

export async function POST(request: Request) {
  if (!isDemoMode()) {
    return NextResponse.json(
      {
        mode: "unconfigured",
        provider: null,
        answer: null,
        message:
          "Demo mode is off and no model provider is configured. This build does not call an external model.",
      },
      { status: 503 },
    );
  }

  let question = "";
  try {
    question = readQuestion(await request.json());
  } catch {
    question = "";
  }

  return NextResponse.json({
    mode: "demo",
    provider: "local-script",
    answer: answerTutor(question),
  });
}
