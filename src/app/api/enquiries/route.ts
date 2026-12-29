import { NextResponse } from "next/server";
import { z } from "zod";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { sendNotificationEmail } from "@/lib/email";
import { getSiteSettings } from "@/lib/settings";

const enquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  companyName: z.string().optional(),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(6, "Valid phone number is required"),
  country: z.string().default("India"),
  enquiryType: z.string().default("General"),
  productCategory: z.string().optional(),
  productId: z.string().optional(),
  message: z.string().min(5, "Please share a brief message"),
});

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let rawData: Record<string, string> = {};
    let attachmentUrl: string | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      formData.forEach((value, key) => {
        if (typeof value === "string") rawData[key] = value;
      });
      const file = formData.get("attachment");
      if (file instanceof File && file.size > 0) {
        if (file.size > 5 * 1024 * 1024) {
          return NextResponse.json({ error: "Attachment must be under 5MB" }, { status: 400 });
        }
        const safeExt = path.extname(file.name).toLowerCase().replace(/[^.a-z0-9]/g, "") || ".bin";
        const allowedExts = [".pdf", ".png", ".jpg", ".jpeg", ".webp", ".doc", ".docx", ".xls", ".xlsx"];
        if (!allowedExts.includes(safeExt)) {
          return NextResponse.json({ error: "Unsupported attachment file type" }, { status: 400 });
        }
        const filename = `enq-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${safeExt}`;
        const uploadDir = path.join(process.cwd(), "public", "uploads");
        await mkdir(uploadDir, { recursive: true });
        await writeFile(path.join(uploadDir, filename), Buffer.from(await file.arrayBuffer()));
        attachmentUrl = `/uploads/${filename}`;
      }
    } else {
      rawData = await req.json();
    }

    const parsed = enquirySchema.safeParse(rawData);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid form data" }, { status: 400 });
    }

    const referenceNo = `WF-ENQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const enquiry = await prisma.enquiry.create({
      data: {
        referenceNo,
        name: parsed.data.name.trim(),
        companyName: parsed.data.companyName?.trim() || null,
        email: parsed.data.email.trim().toLowerCase(),
        phone: parsed.data.phone.trim(),
        country: parsed.data.country.trim() || "India",
        enquiryType: parsed.data.enquiryType,
        productCategory: parsed.data.productCategory || null,
        productId: parsed.data.productId || null,
        message: parsed.data.message.trim(),
        attachmentUrl,
        status: "NEW",
      },
    });

    const settings = await getSiteSettings();
    await sendNotificationEmail({
      to: settings.primary_email,
      subject: `New ${enquiry.enquiryType} Enquiry — ${referenceNo}`,
      text: `From: ${enquiry.name} (${enquiry.email}, ${enquiry.phone})\nCompany: ${enquiry.companyName || "—"}\nMessage: ${enquiry.message}`,
    });

    return NextResponse.json({ ok: true, referenceNo: enquiry.referenceNo, id: enquiry.id }, { status: 201 });
  } catch (err) {
    console.error("Enquiry POST error:", err);
    return NextResponse.json({ error: "Unable to submit enquiry right now" }, { status: 500 });
  }
}
