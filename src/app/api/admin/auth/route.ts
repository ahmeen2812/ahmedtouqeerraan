import { NextResponse } from "next/server";
import {
  clearAdminSession,
  createAdminSession,
  isValidSecretPath,
  verifyAdminPassword,
} from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { secret?: string; password?: string };
    if (!body.secret || !isValidSecretPath(body.secret)) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    if (!body.password || !verifyAdminPassword(body.password)) {
      return NextResponse.json({ error: "Invalid passcode." }, { status: 401 });
    }

    await createAdminSession();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }
}

export async function DELETE() {
  await clearAdminSession();
  return NextResponse.json({ ok: true });
}
