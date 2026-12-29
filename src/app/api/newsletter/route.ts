import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid email" }, { status: 400 });
    }
    const email = parsed.data.email.toLowerCase().trim();
    const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } });
    if (existing) {
      await prisma.newsletterSubscriber.update({ where: { email }, data: { isActive: true } });
      return NextResponse.json({ ok: true, message: "You are already subscribed to WhiteFire updates." });
    }
    await prisma.newsletterSubscriber.create({
      data: {
        email,
        name: parsed.data.name?.trim() || null,
        source: parsed.data.source || "website",
      },
    });
    return NextResponse.json({ ok: true, message: "Thank you for subscribing to WhiteFire Insights." }, { status: 201 });
  } catch (err) {
    console.error("Newsletter error:", err);
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}
