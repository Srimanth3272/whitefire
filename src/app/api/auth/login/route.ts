import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  checkLoginRateLimit,
  createSession,
  getClientIp,
  logAdminActivity,
  recordLoginAttempt,
  setSessionCookie,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password is required"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid credentials" }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase().trim();
    const ip = getClientIp(req);
    const rateKey = `${email}:${ip}`;

    const rate = await checkLoginRateLimit(rateKey);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many failed login attempts. Please wait 15 minutes before trying again." },
        { status: 429 }
      );
    }

    const user = await prisma.adminUser.findUnique({
      where: { email },
      include: { role: true },
    });

    if (!user || !user.isActive) {
      await recordLoginAttempt(rateKey, false);
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!valid) {
      await recordLoginAttempt(rateKey, false);
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    await recordLoginAttempt(rateKey, true);

    const { jwt, expiresAt } = await createSession(
      user.id,
      user.role.name,
      ip,
      req.headers.get("user-agent") || undefined
    );
    const isHttps =
      req.headers.get("x-forwarded-proto") === "https" ||
      req.url.startsWith("https://");
    await setSessionCookie(jwt, expiresAt, isHttps);

    await prisma.adminUser.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    await logAdminActivity({
      adminId: user.id,
      adminName: user.name,
      action: "LOGIN",
      entityType: "Auth",
      entityId: user.id,
      summary: `${user.email} signed in to the Admin Portal (${user.role.name}).`,
      ipAddress: ip,
    });

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        title: user.title,
        role: user.role.name,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Authentication service error" }, { status: 500 });
  }
}
