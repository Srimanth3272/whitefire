import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { requireAdminApi } from "@/lib/auth";

export async function POST(req: Request) {
  const { errorResponse } = await requireAdminApi("products:write");
  if (errorResponse) return errorResponse;

  try {
    const formData = await req.formData();
    const files = formData.getAll("files");
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const urls: string[] = [];

    for (const item of files) {
      if (!(item instanceof File) || item.size === 0) continue;
      if (item.size > 8 * 1024 * 1024) {
        return NextResponse.json({ error: "Each image must be under 8MB" }, { status: 400 });
      }
      const ext = path.extname(item.name).toLowerCase();
      if (!allowed.includes(ext)) {
        return NextResponse.json({ error: "Only JPG, PNG, and WebP images are allowed" }, { status: 400 });
      }
      const name = `wf-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
      await writeFile(path.join(uploadDir, name), Buffer.from(await item.arrayBuffer()));
      urls.push(`/uploads/${name}`);
    }

    return NextResponse.json({ urls });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
