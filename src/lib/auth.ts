import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SignJWT, jwtVerify } from "jose";
import crypto from "crypto";
import { prisma } from "./prisma";
import { safeJsonParse } from "./utils";

export const SESSION_COOKIE_NAME = "wf_session";
const SESSION_TTL_HOURS = 24;

function getSecretKey() {
  const secret = process.env.AUTH_SECRET || "whitefire-dev-secret-change-in-production-9f4e2a7c8b1d3e6f";
  return new TextEncoder().encode(secret);
}

export interface SessionAdmin {
  id: string;
  email: string;
  name: string;
  title: string | null;
  role: string;
  permissions: string[];
  sessionId: string;
}

export async function createSession(userId: string, roleName: string, ipAddress?: string, userAgent?: string) {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_HOURS * 60 * 60 * 1000);

  await prisma.adminSession.create({
    data: {
      token: rawToken,
      userId,
      ipAddress: ipAddress || null,
      userAgent: userAgent?.slice(0, 250) || null,
      expiresAt,
    },
  });

  const jwt = await new SignJWT({ tok: rawToken, sub: userId, role: roleName })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_HOURS}h`)
    .sign(getSecretKey());

  return { jwt, expiresAt, rawToken };
}

export async function setSessionCookie(jwt: string, expiresAt: Date, isHttps = false) {
  const cookieStore = cookies();
  const forceSecure = process.env.COOKIE_SECURE === "true";
  cookieStore.set(SESSION_COOKIE_NAME, jwt, {
    httpOnly: true,
    sameSite: "lax",
    secure: forceSecure || isHttps,
    path: "/",
    expires: expiresAt,
  });
}

export async function getSessionAdmin(): Promise<SessionAdmin | null> {
  const cookieStore = cookies();
  const jwt = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!jwt) return null;

  try {
    const { payload } = await jwtVerify(jwt, getSecretKey());
    const rawToken = payload.tok as string | undefined;
    if (!rawToken) return null;

    const session = await prisma.adminSession.findUnique({
      where: { token: rawToken },
      include: {
        user: {
          include: { role: true },
        },
      },
    });

    if (!session || session.expiresAt < new Date() || !session.user.isActive) {
      return null;
    }

    return {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      title: session.user.title,
      role: session.user.role.name,
      permissions: safeJsonParse<string[]>(session.user.role.permissions, []),
      sessionId: session.id,
    };
  } catch {
    return null;
  }
}

export async function revokeCurrentSession() {
  const cookieStore = cookies();
  const jwt = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (jwt) {
    try {
      const { payload } = await jwtVerify(jwt, getSecretKey());
      const rawToken = payload.tok as string | undefined;
      if (rawToken) {
        await prisma.adminSession.deleteMany({ where: { token: rawToken } });
      }
    } catch {
      // ignore invalid jwt on logout
    }
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export function hasPermission(admin: SessionAdmin, permission: string): boolean {
  if (admin.role === "SUPER_ADMIN") return true;
  return admin.permissions.includes(permission);
}

export async function requireAdminApi(permission?: string) {
  const admin = await getSessionAdmin();
  if (!admin) {
    return {
      admin: null,
      errorResponse: NextResponse.json({ error: "Authentication required" }, { status: 401 }),
    };
  }
  if (permission && !hasPermission(admin, permission)) {
    return {
      admin: null,
      errorResponse: NextResponse.json({ error: "Insufficient permissions for this action" }, { status: 403 }),
    };
  }
  return { admin, errorResponse: null };
}

export async function checkLoginRateLimit(key: string): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const windowMs = 15 * 60 * 1000;
  const maxAttempts = 6;
  const since = new Date(Date.now() - windowMs);

  const recentFails = await prisma.loginAttempt.count({
    where: {
      key,
      success: false,
      createdAt: { gte: since },
    },
  });

  if (recentFails >= maxAttempts) {
    return { allowed: false, retryAfterSec: 900 };
  }
  return { allowed: true, retryAfterSec: 0 };
}

export async function recordLoginAttempt(key: string, success: boolean) {
  await prisma.loginAttempt.create({ data: { key, success } });
  // Prune old records quietly
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
  await prisma.loginAttempt.deleteMany({ where: { createdAt: { lt: cutoff } } }).catch(() => {});
}

export async function logAdminActivity(params: {
  adminId?: string | null;
  adminName: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  summary: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string | null;
}) {
  await prisma.adminActivityLog.create({
    data: {
      adminId: params.adminId ?? null,
      adminName: params.adminName,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId ?? null,
      summary: params.summary,
      metadata: params.metadata ? JSON.stringify(params.metadata) : null,
      ipAddress: params.ipAddress ?? null,
    },
  });
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}
