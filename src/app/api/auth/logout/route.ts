import { NextResponse } from "next/server";
import { getClientIp, getSessionAdmin, logAdminActivity, revokeCurrentSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const admin = await getSessionAdmin();
    await revokeCurrentSession();
    if (admin) {
      await logAdminActivity({
        adminId: admin.id,
        adminName: admin.name,
        action: "LOGOUT",
        entityType: "Auth",
        entityId: admin.id,
        summary: `${admin.email} signed out.`,
        ipAddress: getClientIp(req),
      });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
