import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().optional(),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  birthday: z.string().optional(),
  address: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid registration" }, { status: 400 });
    }

    if (isDatabaseConfigured) {
      await prisma.clientRegistration.create({
        data: {
          firstName: parsed.data.firstName.trim(),
          lastName: parsed.data.lastName?.trim() || null,
          email: parsed.data.email.trim().toLowerCase(),
          phone: parsed.data.phone?.trim() || null,
          birthday: parsed.data.birthday?.trim() || null,
          address: parsed.data.address?.trim() || null,
        },
      });
    }

    return NextResponse.json({ ok: true, message: "Thank you for registering with WhiteFire Diamonds." }, { status: 201 });
  } catch (err) {
    console.error("Registration error:", err);
    return NextResponse.json({ error: "Unable to complete registration right now" }, { status: 500 });
  }
}
