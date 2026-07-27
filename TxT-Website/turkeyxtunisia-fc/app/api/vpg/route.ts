import { NextRequest, NextResponse } from "next/server";
import { isAdminSession } from "@/lib/session";
import { getVpgData, saveVpgData, EMPTY_VPG_DATA, type VpgSeasonData } from "@/lib/vpg";

export async function GET() {
  const data = await getVpgData();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  if (!isAdminSession()) {
    return NextResponse.json({ ok: false, error: "Not logged in." }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Invalid data." }, { status: 400 });
  }

  const data: VpgSeasonData = { ...EMPTY_VPG_DATA, ...body };

  try {
    const saved = await saveVpgData(data);
    return NextResponse.json({ ok: true, data: saved });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Save failed." },
      { status: 500 }
    );
  }
}
